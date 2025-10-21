import fastGlob from 'fast-glob';

export interface StructureAnalysis {
  directories: string[];
  files: string[];
  totalFiles: number;
  sourceFiles: string[];
  testFiles: string[];
  configFiles: string[];
  recommendations: string[];
  patterns: {
    hasSourceDir: boolean;
    hasTestDir: boolean;
    hasDocsDir: boolean;
    hasPublicDir: boolean;
    hasConfigDir: boolean;
  };
}

export class StructureAnalyzer {
  constructor(private projectPath: string) {}

  async analyze(): Promise<StructureAnalysis> {
    const allFiles = await this.getAllFiles();
    const directories = await this.getDirectories();

    const sourceFiles = allFiles.filter((f) => this.isSourceFile(f));
    const testFiles = allFiles.filter((f) => this.isTestFile(f));
    const configFiles = allFiles.filter((f) => this.isConfigFile(f));

    const patterns = {
      hasSourceDir: directories.some((d) => d.includes('src') || d.includes('source')),
      hasTestDir: directories.some((d) => d.includes('test') || d.includes('__tests__')),
      hasDocsDir: directories.some((d) => d.includes('docs') || d.includes('documentation')),
      hasPublicDir: directories.some((d) => d.includes('public') || d.includes('static')),
      hasConfigDir: directories.some((d) => d.includes('config')),
    };

    const recommendations = this.generateRecommendations(patterns, directories);

    return {
      directories,
      files: allFiles,
      totalFiles: allFiles.length,
      sourceFiles,
      testFiles,
      configFiles,
      recommendations,
      patterns,
    };
  }

  private async getAllFiles(): Promise<string[]> {
    const files = await fastGlob('**/*', {
      cwd: this.projectPath,
      ignore: ['node_modules/**', 'dist/**', 'build/**', '.git/**', 'coverage/**'],
      onlyFiles: true,
      dot: true,
    });
    return files;
  }

  private async getDirectories(): Promise<string[]> {
    const dirs = await fastGlob('**/*', {
      cwd: this.projectPath,
      ignore: ['node_modules/**', 'dist/**', 'build/**', '.git/**'],
      onlyDirectories: true,
    });
    return dirs;
  }

  private isSourceFile(file: string): boolean {
    const sourceExtensions = ['.ts', '.tsx', '.js', '.jsx', '.py', '.java', '.go', '.rs', '.sol'];
    return sourceExtensions.some((ext) => file.endsWith(ext)) && !this.isTestFile(file);
  }

  private isTestFile(file: string): boolean {
    return (
      file.includes('.test.') ||
      file.includes('.spec.') ||
      file.includes('__tests__') ||
      file.includes('/test/') ||
      file.includes('/tests/')
    );
  }

  private isConfigFile(file: string): boolean {
    const configFiles = [
      'package.json',
      'tsconfig.json',
      'webpack.config',
      'vite.config',
      'next.config',
      '.eslintrc',
      '.prettierrc',
      'hardhat.config',
      'truffle-config',
    ];
    return configFiles.some((cf) => file.includes(cf));
  }

  private generateRecommendations(patterns: StructureAnalysis['patterns'], directories: string[]): string[] {
    const recommendations: string[] = [];

    if (!patterns.hasSourceDir) {
      recommendations.push('Consider organizing source code in a "src" directory');
    }

    if (!patterns.hasTestDir && directories.length > 0) {
      recommendations.push('Add a dedicated directory for tests (e.g., "tests" or "__tests__")');
    }

    if (!patterns.hasDocsDir) {
      recommendations.push('Create a "docs" directory for project documentation');
    }

    // Check for proper separation of concerns
    const hasProperStructure = patterns.hasSourceDir && (patterns.hasTestDir || patterns.hasDocsDir);
    if (!hasProperStructure) {
      recommendations.push('Implement proper separation of concerns with dedicated directories');
    }

    return recommendations;
  }
}
