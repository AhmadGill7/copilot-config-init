import inquirer from 'inquirer';
import chalk from 'chalk';
import ora from 'ora';
import { StructureAnalyzer } from '../analyzers/structure-analyzer';
import { CodeAnalyzer } from '../analyzers/code-analyzer';
import { FrameworkDetector } from '../analyzers/framework-detector';
import { InstructionGenerator } from '../generators/instruction-generator';
import { DocumentationGenerator } from '../generators/documentation-generator';
import { TemplateBootstrapper } from '../generators/template-bootstrapper';
import { FileUtils } from '../utils/file-utils';
import { FeatureSelector } from '../prompts/feature-selector';
import type { ProjectFeatures } from '../types/project-features';

export interface InitOptions {
  force?: boolean;
  template?: string;
  skipAnalysis?: boolean;
}

export async function initializeProject(options: InitOptions): Promise<void> {
  const projectPath = process.cwd();
  const fileUtils = new FileUtils(projectPath);

  // Check if project has existing files
  const hasFiles = await fileUtils.hasProjectFiles();

  if (!hasFiles) {
    // No project exists - bootstrap new project
    console.log(chalk.yellow('📦 No existing project detected.\n'));
    await bootstrapNewProject(projectPath, options);
  } else {
    // Existing project - analyze and generate configs
    console.log(chalk.cyan('📂 Existing project detected.\n'));
    await analyzeExistingProject(projectPath, options);
  }

  // Generate AI instructions
  await generateAIInstructions(projectPath);

  // Generate documentation
  await generateProjectDocs(projectPath);

  // Show next steps
  displayNextSteps();
}

async function bootstrapNewProject(projectPath: string, options: InitOptions): Promise<void> {
  let projectType = options.template;

  if (!projectType) {
    const answers = await inquirer.prompt([
      {
        type: 'list',
        name: 'projectType',
        message: 'What type of project would you like to create?',
        choices: [
          { name: 'React App (with Vite)', value: 'react-vite' },
          { name: 'Next.js App', value: 'nextjs' },
          { name: 'Express API', value: 'express' },
          { name: 'MERN Stack', value: 'mern' },
          { name: 'Smart Contract (Hardhat)', value: 'hardhat' },
          { name: 'TypeScript Library', value: 'ts-library' },
          { name: 'Node.js CLI Tool', value: 'node-cli' },
          { name: 'Custom (I\'ll configure manually)', value: 'custom' },
        ],
      },
    ]);
    projectType = answers.projectType;
  }

  if (projectType && projectType !== 'custom') {
    // Ask for package manager preference
    const pkgManagerAnswer = await inquirer.prompt([
      {
        type: 'list',
        name: 'packageManager',
        message: 'Which package manager would you like to use?',
        choices: [
          { name: 'pnpm (Recommended - Fast and efficient)', value: 'pnpm' },
          { name: 'npm (Default Node.js package manager)', value: 'npm' },
          { name: 'yarn (Popular alternative)', value: 'yarn' },
        ],
        default: 'pnpm',
      },
    ]);

    // Ask if user wants to configure features now
    const { configureNow } = await inquirer.prompt([
      {
        type: 'confirm',
        name: 'configureNow',
        message: 'Would you like to configure project features now (auth, database, UI library, etc.)?',
        default: true,
      },
    ]);

    let features: ProjectFeatures = {};
    
    if (configureNow) {
      console.log(chalk.cyan('\n📋 Project Feature Configuration\n'));
      const featureSelector = new FeatureSelector();
      features = await featureSelector.promptForFeatures(projectType);
      
      // Display selected features summary
      console.log(chalk.green('\n✅ Features selected:\n'));
      if (features.auth && features.auth !== 'none') {
        console.log(chalk.gray(`  Authentication: ${features.auth}`));
      }
      if (features.database && features.database !== 'none') {
        console.log(chalk.gray(`  Database: ${features.database} ${features.orm ? `with ${features.orm}` : ''}`));
      }
      if (features.uiLibrary && features.uiLibrary !== 'none') {
        console.log(chalk.gray(`  UI Library: ${features.uiLibrary}`));
      }
      if (features.stateManagement && features.stateManagement !== 'none') {
        console.log(chalk.gray(`  State Management: ${features.stateManagement}`));
      }
      if (features.apiLayer && features.apiLayer !== 'none') {
        console.log(chalk.gray(`  API Layer: ${features.apiLayer}`));
      }
      if (features.testing && features.testing !== 'none') {
        console.log(chalk.gray(`  Testing: ${features.testing}`));
      }
      if (features.additionalFeatures && features.additionalFeatures.length > 0) {
        console.log(chalk.gray(`  Additional: ${features.additionalFeatures.join(', ')}`));
      }
      console.log('');
    }

    const spinner = ora('Creating project structure...').start();
    const bootstrapper = new TemplateBootstrapper(projectPath);
    await bootstrapper.bootstrap(projectType, pkgManagerAnswer.packageManager, features);
    spinner.succeed('Project structure created');

    // Install dependencies
    await installDependencies(projectPath, pkgManagerAnswer.packageManager);
  }
}

async function analyzeExistingProject(projectPath: string, options: InitOptions): Promise<void> {
  if (options.skipAnalysis) {
    console.log(chalk.gray('⏭️  Skipping analysis...\n'));
    return;
  }

  // Detect framework
  const spinner = ora('Detecting framework...').start();
  const frameworkDetector = new FrameworkDetector(projectPath);
  const framework = await frameworkDetector.detect();
  spinner.succeed(`Framework detected: ${chalk.cyan(framework.name || 'Unknown')}`);

  // Analyze structure
  spinner.start('Analyzing project structure...');
  const structureAnalyzer = new StructureAnalyzer(projectPath);
  const structureAnalysis = await structureAnalyzer.analyze();
  spinner.succeed(`Structure analyzed: ${chalk.cyan(structureAnalysis.totalFiles)} files in ${chalk.cyan(structureAnalysis.directories.length)} directories`);

  // Analyze code patterns
  spinner.start('Analyzing code patterns...');
  const codeAnalyzer = new CodeAnalyzer(projectPath);
  const codeAnalysis = await codeAnalyzer.analyze();
  spinner.succeed(`Code patterns analyzed: ${chalk.cyan(codeAnalysis.patterns.length)} patterns detected`);

  // Store analysis results
  const fileUtils = new FileUtils(projectPath);
  await fileUtils.saveAnalysis({
    framework,
    structure: structureAnalysis,
    code: codeAnalysis,
    timestamp: new Date().toISOString(),
  });
}

async function generateAIInstructions(projectPath: string): Promise<void> {
  const spinner = ora('Generating AI instruction files...').start();

  const generator = new InstructionGenerator(projectPath);
  const instructionTypes = await askForInstructionTypes();

  for (const type of instructionTypes) {
    await generator.generate(type);
  }

  spinner.succeed('AI instruction files generated');
}

async function askForInstructionTypes(): Promise<string[]> {
  const answers = await inquirer.prompt([
    {
      type: 'checkbox',
      name: 'types',
      message: 'Which AI assistant configurations would you like to generate?',
      choices: [
        { name: 'GitHub Copilot (.github/copilot-instructions.md)', value: 'github-copilot', checked: true },
        { name: 'Cursor AI (.cursorrules)', value: 'cursor', checked: true },
        { name: 'VS Code (.vscode/ai-instructions.md)', value: 'vscode', checked: true },
        { name: 'Universal Config (.aiconfig.json)', value: 'universal', checked: true },
      ],
      validate: (answer) => {
        if (answer.length < 1) {
          return 'You must choose at least one configuration type.';
        }
        return true;
      },
    },
  ]);

  return answers.types;
}

async function generateProjectDocs(projectPath: string): Promise<void> {
  const spinner = ora('Generating project documentation...').start();

  const generator = new DocumentationGenerator(projectPath);
  await generator.generateAll();

  spinner.succeed('Project documentation generated');
}

async function installDependencies(projectPath: string, packageManager: string): Promise<void> {
  const spinner = ora(`Installing dependencies with ${packageManager}...`).start();
  
  try {
    const { spawn } = await import('child_process');
    
    return new Promise((resolve, _reject) => {
      const install = spawn(packageManager, ['install'], {
        cwd: projectPath,
        stdio: 'inherit',
        shell: true,
      });

      install.on('close', (code) => {
        if (code === 0) {
          spinner.succeed(`Dependencies installed successfully with ${packageManager}`);
          resolve();
        } else {
          spinner.fail(`Failed to install dependencies with ${packageManager}`);
          console.log(chalk.yellow(`\n⚠️  You can manually install dependencies by running: ${packageManager} install\n`));
          resolve(); // Continue even if installation fails
        }
      });

      install.on('error', (err) => {
        spinner.fail(`Failed to install dependencies: ${err.message}`);
        console.log(chalk.yellow(`\n⚠️  You can manually install dependencies by running: ${packageManager} install\n`));
        resolve(); // Continue even if installation fails
      });
    });
  } catch (error) {
    spinner.fail('Failed to install dependencies');
    console.log(chalk.yellow(`\n⚠️  You can manually install dependencies by running: ${packageManager} install\n`));
  }
}

function displayNextSteps(): void {
  console.log(chalk.green.bold('\n🎉 Setup Complete!\n'));
  console.log(chalk.white('Next steps:\n'));
  console.log(chalk.gray('  1. Review the generated AI instruction files'));
  console.log(chalk.gray('  2. Check the documentation in the /docs folder'));
  console.log(chalk.gray('  3. Open your project in your AI-powered IDE'));
  console.log(chalk.gray('  4. Start coding with enhanced AI assistance!\n'));
  console.log(chalk.cyan('💡 Tip: Run') + chalk.yellow(' ai-agent-init analyze ') + chalk.cyan('to re-analyze your project anytime.\n'));
}
