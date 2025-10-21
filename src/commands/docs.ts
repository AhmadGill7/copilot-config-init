import ora from 'ora';
import chalk from 'chalk';
import { DocumentationGenerator } from '../generators/documentation-generator';

export interface DocsOptions {
  force?: boolean;
}

export async function generateDocs(options: DocsOptions): Promise<void> {
  const projectPath = process.cwd();
  const spinner = ora('Generating documentation...').start();

  try {
    const generator = new DocumentationGenerator(projectPath);

    // Generate all documentation files
    await generator.generateAll(options.force);

    spinner.succeed('Documentation generated successfully');

    console.log(chalk.green('\n📚 Generated documentation files:'));
    console.log(chalk.gray('  • docs/technical-requirements.md'));
    console.log(chalk.gray('  • docs/best-practices.md'));
    console.log(chalk.gray('  • docs/architecture.md'));
    console.log(chalk.gray('  • docs/ai-instructions.md'));

  } catch (error) {
    spinner.fail('Documentation generation failed');
    throw error;
  }
}
