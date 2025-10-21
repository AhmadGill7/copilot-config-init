import fs from 'fs-extra';
import path from 'path';
import fastGlob from 'fast-glob';

export interface CodeAnalysis {
  patterns: CodePattern[];
  styleGuide: StyleGuide;
  namingConventions: NamingConventions;
  recommendations: string[];
  languages: string[];
  complexity: {
    average: number;
    high: string[];
  };
}

export interface CodePattern {
  type: string;
  description: string;
  examples: string[];
  frequency: number;
}

export interface StyleGuide {
  indentation: 'spaces' | 'tabs';
  indentSize: number;
  quotes: 'single' | 'double';
  semicolons: boolean;
  trailingCommas: boolean;
}

export interface NamingConventions {
  type: 'camelCase' | 'PascalCase' | 'snake_case' | 'mixed';
  functions: string;
  classes: string;
  variables: string;
}

export class CodeAnalyzer {
  constructor(private projectPath: string) {}

  async analyze(): Promise<CodeAnalysis> {
    const sourceFiles = await this.getSourceFiles();
    const languages = this.detectLanguages(sourceFiles);

    const patterns: CodePattern[] = [];
    const styleData = {
      spaces: 0,
      tabs: 0,
      singleQuotes: 0,
      doubleQuotes: 0,
      semicolons: 0,
      noSemicolons: 0,
    };

    const namingData = {
      camelCase: 0,
      PascalCase: 0,
      snakeCase: 0,
    };

    // Analyze a sample of files to detect patterns
    const sampleFiles = sourceFiles.slice(0, Math.min(20, sourceFiles.length));

    for (const file of sampleFiles) {
      try {
        const content = await fs.readFile(path.join(this.projectPath, file), 'utf-8');
        this.analyzeStyle(content, styleData);
        await this.analyzePatterns(content, patterns, file);
        this.analyzeNaming(content, namingData);
      } catch (error) {
        // Skip files that can't be analyzed
        continue;
      }
    }

    const styleGuide = this.determineStyleGuide(styleData);
    const namingConventions = this.determineNamingConventions(namingData);
    const recommendations = this.generateCodeRecommendations(patterns, styleGuide);

    return {
      patterns,
      styleGuide,
      namingConventions,
      recommendations,
      languages,
      complexity: {
        average: 0,
        high: [],
      },
    };
  }

  private async getSourceFiles(): Promise<string[]> {
    const files = await fastGlob('**/*.{js,jsx,ts,tsx,py,java,go,rs,sol}', {
      cwd: this.projectPath,
      ignore: ['node_modules/**', 'dist/**', 'build/**', '.git/**', '**/*.test.*', '**/*.spec.*'],
    });
    return files;
  }

  private detectLanguages(files: string[]): string[] {
    const languages = new Set<string>();

    files.forEach((file) => {
      const ext = path.extname(file);
      const langMap: Record<string, string> = {
        '.js': 'JavaScript',
        '.jsx': 'JavaScript (React)',
        '.ts': 'TypeScript',
        '.tsx': 'TypeScript (React)',
        '.py': 'Python',
        '.java': 'Java',
        '.go': 'Go',
        '.rs': 'Rust',
        '.sol': 'Solidity',
      };

      if (langMap[ext]) {
        languages.add(langMap[ext]);
      }
    });

    return Array.from(languages);
  }

  private analyzeStyle(content: string, styleData: Record<string, number>): void {
    // Check indentation
    const spaceIndent = content.match(/^\s{2,4}\S/m);
    const tabIndent = content.match(/^\t+\S/m);

    if (spaceIndent) styleData.spaces++;
    if (tabIndent) styleData.tabs++;

    // Check quotes
    const singleQuotes = (content.match(/'[^']*'/g) || []).length;
    const doubleQuotes = (content.match(/"[^"]*"/g) || []).length;

    styleData.singleQuotes += singleQuotes;
    styleData.doubleQuotes += doubleQuotes;

    // Check semicolons
    const withSemicolons = content.match(/;[\s]*$/gm);
    const withoutSemicolons = content.match(/[^;{}\s][\s]*$/gm);

    if (withSemicolons) styleData.semicolons += withSemicolons.length;
    if (withoutSemicolons) styleData.noSemicolons += withoutSemicolons.length;
  }

  private async analyzePatterns(content: string, patterns: CodePattern[], file: string): Promise<void> {
    // Detect common patterns
    if (content.includes('React') || content.includes('useState') || content.includes('useEffect')) {
      this.addPattern(patterns, {
        type: 'React Hooks',
        description: 'React functional components with hooks',
        examples: [file],
        frequency: 1,
      });
    }

    if (content.includes('async') && content.includes('await')) {
      this.addPattern(patterns, {
        type: 'Async/Await',
        description: 'Asynchronous programming with async/await',
        examples: [file],
        frequency: 1,
      });
    }

    if (content.includes('export default')) {
      this.addPattern(patterns, {
        type: 'Default Exports',
        description: 'ES6 default exports',
        examples: [file],
        frequency: 1,
      });
    }

    if (content.includes('class ') && content.includes('extends')) {
      this.addPattern(patterns, {
        type: 'Class Inheritance',
        description: 'Object-oriented programming with classes',
        examples: [file],
        frequency: 1,
      });
    }
  }

  private addPattern(patterns: CodePattern[], newPattern: CodePattern): void {
    const existing = patterns.find((p) => p.type === newPattern.type);
    if (existing) {
      existing.frequency++;
      if (!existing.examples.includes(newPattern.examples[0])) {
        existing.examples.push(newPattern.examples[0]);
      }
    } else {
      patterns.push(newPattern);
    }
  }

  private analyzeNaming(content: string, namingData: Record<string, number>): void {
    // Simple pattern matching for naming conventions
    const camelCasePattern = /[a-z]+[A-Z][a-zA-Z]*/g;
    const PascalCasePattern = /[A-Z][a-z]+[A-Z][a-zA-Z]*/g;
    const snakeCasePattern = /[a-z]+_[a-z_]*/g;

    namingData.camelCase += (content.match(camelCasePattern) || []).length;
    namingData.PascalCase += (content.match(PascalCasePattern) || []).length;
    namingData.snakeCase += (content.match(snakeCasePattern) || []).length;
  }

  private determineStyleGuide(styleData: Record<string, number>): StyleGuide {
    return {
      indentation: styleData.spaces > styleData.tabs ? 'spaces' : 'tabs',
      indentSize: 2,
      quotes: styleData.singleQuotes > styleData.doubleQuotes ? 'single' : 'double',
      semicolons: styleData.semicolons > styleData.noSemicolons,
      trailingCommas: true,
    };
  }

  private determineNamingConventions(namingData: Record<string, number>): NamingConventions {
    const max = Math.max(namingData.camelCase, namingData.PascalCase, namingData.snakeCase);
    const dominantStyle =
      max === namingData.camelCase ? 'camelCase' : max === namingData.PascalCase ? 'PascalCase' : 'snake_case';

    return {
      type: dominantStyle,
      functions: 'camelCase',
      classes: 'PascalCase',
      variables: 'camelCase',
    };
  }

  private generateCodeRecommendations(patterns: CodePattern[], style: StyleGuide): string[] {
    const recommendations: string[] = [];

    recommendations.push(`Use ${style.indentation} for indentation (${style.indentSize} ${style.indentation})`);
    recommendations.push(`Use ${style.quotes} quotes consistently`);
    recommendations.push(`${style.semicolons ? 'Use' : 'Avoid'} semicolons`);

    if (patterns.some((p) => p.type === 'React Hooks')) {
      recommendations.push('Prefer functional components with hooks over class components');
    }

    if (patterns.some((p) => p.type === 'Async/Await')) {
      recommendations.push('Use async/await for asynchronous operations');
    }

    recommendations.push('Follow consistent naming conventions throughout the codebase');
    recommendations.push('Add JSDoc/TypeDoc comments for exported functions and classes');

    return recommendations;
  }
}
