#!/usr/bin/env node

import { Command } from 'commander';
import chalk from 'chalk';
import { initializeProject } from './commands/init';
import { analyzeProject } from './commands/analyze';
import { generateDocs } from './commands/docs';

const program = new Command();

program
  .name('ai-agent-init')
  .description('AI Agent Project Assistant - Generate context-aware instructions for AI coding assistants')
  .version('1.0.0');

program
  .command('init')
  .description('Initialize AI agent configuration for your project')
  .option('-f, --force', 'Force overwrite existing configuration')
  .option('-t, --template <type>', 'Specify project template (react, nextjs, express, etc.)')
  .option('--skip-analysis', 'Skip code analysis and use defaults')
  .action(async (options) => {
    try {
      console.log(chalk.blue.bold('\n🤖 AI Agent Project Assistant\n'));
      await initializeProject(options);
      console.log(chalk.green.bold('\n✅ Initialization complete!\n'));
    } catch (error) {
      console.error(chalk.red.bold('\n❌ Error:'), error instanceof Error ? error.message : error);
      process.exit(1);
    }
  });

program
  .command('analyze')
  .description('Analyze project structure and code patterns')
  .option('-o, --output <path>', 'Output path for analysis report')
  .action(async (options) => {
    try {
      console.log(chalk.blue.bold('\n📊 Analyzing project...\n'));
      await analyzeProject(options);
      console.log(chalk.green.bold('\n✅ Analysis complete!\n'));
    } catch (error) {
      console.error(chalk.red.bold('\n❌ Error:'), error instanceof Error ? error.message : error);
      process.exit(1);
    }
  });

program
  .command('docs')
  .description('Generate or update project documentation')
  .option('-f, --force', 'Force overwrite existing documentation')
  .action(async (options) => {
    try {
      console.log(chalk.blue.bold('\n📝 Generating documentation...\n'));
      await generateDocs(options);
      console.log(chalk.green.bold('\n✅ Documentation generated!\n'));
    } catch (error) {
      console.error(chalk.red.bold('\n❌ Error:'), error instanceof Error ? error.message : error);
      process.exit(1);
    }
  });

program.parse(process.argv);

if (!process.argv.slice(2).length) {
  program.outputHelp();
}
