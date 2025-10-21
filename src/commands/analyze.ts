import ora from 'ora';
import chalk from 'chalk';
import { StructureAnalyzer, StructureAnalysis } from '../analyzers/structure-analyzer';
import { CodeAnalyzer, CodeAnalysis } from '../analyzers/code-analyzer';
import { FrameworkDetector, FrameworkInfo } from '../analyzers/framework-detector';
import { FileUtils } from '../utils/file-utils';

export interface AnalyzeOptions {
  output?: string;
}

export async function analyzeProject(options: AnalyzeOptions): Promise<void> {
  const projectPath = process.cwd();
  const spinner = ora('Starting project analysis...').start();

  try {
    // Framework detection
    spinner.text = 'Detecting framework and technologies...';
    const frameworkDetector = new FrameworkDetector(projectPath);
    const framework = await frameworkDetector.detect();
    spinner.succeed(`Framework: ${chalk.cyan(framework.name || 'Unknown')} ${framework.version ? `v${framework.version}` : ''}`);

    // Structure analysis
    spinner.start('Analyzing project structure...');
    const structureAnalyzer = new StructureAnalyzer(projectPath);
    const structure = await structureAnalyzer.analyze();
    spinner.succeed(`Structure: ${chalk.cyan(structure.totalFiles)} files, ${chalk.cyan(structure.directories.length)} directories`);

    // Code analysis
    spinner.start('Analyzing code patterns and style...');
    const codeAnalyzer = new CodeAnalyzer(projectPath);
    const code = await codeAnalyzer.analyze();
    spinner.succeed(`Code patterns: ${chalk.cyan(code.patterns.length)} patterns detected`);

    // Generate report
    const report = generateAnalysisReport(framework, structure, code);

    // Save or display report
    if (options.output) {
      spinner.start('Saving analysis report...');
      const fileUtils = new FileUtils(projectPath);
      await fileUtils.writeFile(options.output, report);
      spinner.succeed(`Report saved to ${chalk.cyan(options.output)}`);
    } else {
      console.log('\n' + report);
    }

    // Save analysis data
    const fileUtils = new FileUtils(projectPath);
    await fileUtils.saveAnalysis({
      framework,
      structure,
      code,
      timestamp: new Date().toISOString(),
    });

  } catch (error) {
    spinner.fail('Analysis failed');
    throw error;
  }
}

function generateAnalysisReport(framework: FrameworkInfo, structure: StructureAnalysis, code: CodeAnalysis): string {
  const lines = [
    chalk.bold.blue('📊 PROJECT ANALYSIS REPORT'),
    chalk.gray('='.repeat(60)),
    '',
    chalk.bold('🔧 Framework & Technologies:'),
    `  Name: ${framework.name || 'Unknown'}`,
    `  Version: ${framework.version || 'N/A'}`,
    `  Type: ${framework.type || 'N/A'}`,
    framework.dependencies ? `  Dependencies: ${Object.keys(framework.dependencies).length}` : '',
    '',
    chalk.bold('📁 Project Structure:'),
    `  Total Files: ${structure.totalFiles}`,
    `  Directories: ${structure.directories.length}`,
    `  Source Files: ${structure.sourceFiles?.length || 0}`,
    `  Test Files: ${structure.testFiles?.length || 0}`,
    '',
    chalk.bold('🎨 Code Patterns:'),
    `  Patterns Detected: ${code.patterns.length}`,
    code.styleGuide ? `  Style: ${code.styleGuide.indentation} ${code.styleGuide.quotes}` : '',
    code.namingConventions ? `  Naming: ${code.namingConventions.type}` : '',
    '',
    chalk.bold('💡 Recommendations:'),
  ];

  // Add recommendations
  if (structure.recommendations) {
    structure.recommendations.forEach((rec: string) => {
      lines.push(`  • ${rec}`);
    });
  }

  if (code.recommendations) {
    code.recommendations.forEach((rec: string) => {
      lines.push(`  • ${rec}`);
    });
  }

  lines.push('', chalk.gray('='.repeat(60)));

  return lines.filter(Boolean).join('\n');
}
