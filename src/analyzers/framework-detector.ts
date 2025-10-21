import fs from 'fs-extra';
import path from 'path';

export interface FrameworkInfo {
  name: string;
  version?: string;
  type: 'frontend' | 'backend' | 'fullstack' | 'blockchain' | 'library' | 'unknown';
  dependencies: Record<string, string>;
  devDependencies: Record<string, string>;
  detectedFeatures: string[];
}

export class FrameworkDetector {
  constructor(private projectPath: string) {}

  async detect(): Promise<FrameworkInfo> {
    const packageJsonPath = path.join(this.projectPath, 'package.json');
    const hasPackageJson = await fs.pathExists(packageJsonPath);

    if (hasPackageJson) {
      return this.detectFromPackageJson(packageJsonPath);
    }

    // Check for other languages
    const hasPython = await this.checkPythonProject();
    if (hasPython) {
      return this.detectPythonFramework();
    }

    const hasJava = await this.checkJavaProject();
    if (hasJava) {
      return this.detectJavaFramework();
    }

    return {
      name: 'Unknown',
      type: 'unknown',
      dependencies: {},
      devDependencies: {},
      detectedFeatures: [],
    };
  }

  private async detectFromPackageJson(packageJsonPath: string): Promise<FrameworkInfo> {
    const packageJson = await fs.readJson(packageJsonPath);
    const dependencies = packageJson.dependencies || {};
    const devDependencies = packageJson.devDependencies || {};
    const allDeps = { ...dependencies, ...devDependencies };

    // Detect framework
    if (allDeps['next']) {
      return {
        name: 'Next.js',
        version: allDeps['next'],
        type: 'fullstack',
        dependencies,
        devDependencies,
        detectedFeatures: this.detectNextJsFeatures(allDeps),
      };
    }

    if (allDeps['react']) {
      const buildTool = allDeps['vite'] ? 'Vite' : allDeps['webpack'] ? 'Webpack' : 'Create React App';
      return {
        name: `React (${buildTool})`,
        version: allDeps['react'],
        type: 'frontend',
        dependencies,
        devDependencies,
        detectedFeatures: this.detectReactFeatures(allDeps),
      };
    }

    if (allDeps['vue']) {
      return {
        name: 'Vue.js',
        version: allDeps['vue'],
        type: 'frontend',
        dependencies,
        devDependencies,
        detectedFeatures: this.detectVueFeatures(allDeps),
      };
    }

    if (allDeps['express']) {
      return {
        name: 'Express.js',
        version: allDeps['express'],
        type: 'backend',
        dependencies,
        devDependencies,
        detectedFeatures: this.detectExpressFeatures(allDeps),
      };
    }

    if (allDeps['@nestjs/core']) {
      return {
        name: 'NestJS',
        version: allDeps['@nestjs/core'],
        type: 'backend',
        dependencies,
        devDependencies,
        detectedFeatures: ['TypeScript', 'Decorators', 'Dependency Injection'],
      };
    }

    if (allDeps['hardhat'] || allDeps['@nomicfoundation/hardhat']) {
      return {
        name: 'Hardhat',
        version: allDeps['hardhat'] || allDeps['@nomicfoundation/hardhat'],
        type: 'blockchain',
        dependencies,
        devDependencies,
        detectedFeatures: this.detectHardhatFeatures(allDeps),
      };
    }

    if (allDeps['truffle']) {
      return {
        name: 'Truffle',
        version: allDeps['truffle'],
        type: 'blockchain',
        dependencies,
        devDependencies,
        detectedFeatures: ['Solidity', 'Smart Contracts'],
      };
    }

    // Check if it's a library/package
    if (packageJson.main || packageJson.module) {
      return {
        name: 'Library/Package',
        type: 'library',
        dependencies,
        devDependencies,
        detectedFeatures: this.detectLibraryFeatures(allDeps),
      };
    }

    return {
      name: 'Node.js',
      type: 'unknown',
      dependencies,
      devDependencies,
      detectedFeatures: this.detectNodeFeatures(allDeps),
    };
  }

  private detectReactFeatures(deps: Record<string, string>): string[] {
    const features: string[] = ['React'];

    if (deps['typescript']) features.push('TypeScript');
    if (deps['react-router-dom'] || deps['react-router']) features.push('React Router');
    if (deps['redux'] || deps['@reduxjs/toolkit']) features.push('Redux');
    if (deps['@tanstack/react-query'] || deps['react-query']) features.push('React Query');
    if (deps['axios']) features.push('Axios');
    if (deps['tailwindcss']) features.push('Tailwind CSS');
    if (deps['sass'] || deps['node-sass']) features.push('SASS');
    if (deps['styled-components'] || deps['@emotion/styled']) features.push('CSS-in-JS');

    return features;
  }

  private detectNextJsFeatures(deps: Record<string, string>): string[] {
    const features: string[] = ['Next.js', 'React', 'SSR'];

    if (deps['typescript']) features.push('TypeScript');
    if (deps['tailwindcss']) features.push('Tailwind CSS');
    if (deps['@vercel/analytics']) features.push('Vercel Analytics');
    if (deps['next-auth']) features.push('NextAuth');
    if (deps['prisma']) features.push('Prisma ORM');

    return features;
  }

  private detectVueFeatures(deps: Record<string, string>): string[] {
    const features: string[] = ['Vue.js'];

    if (deps['typescript']) features.push('TypeScript');
    if (deps['vue-router']) features.push('Vue Router');
    if (deps['pinia'] || deps['vuex']) features.push('State Management');
    if (deps['vite']) features.push('Vite');

    return features;
  }

  private detectExpressFeatures(deps: Record<string, string>): string[] {
    const features: string[] = ['Express'];

    if (deps['typescript']) features.push('TypeScript');
    if (deps['mongoose']) features.push('MongoDB (Mongoose)');
    if (deps['sequelize']) features.push('SQL (Sequelize)');
    if (deps['jsonwebtoken']) features.push('JWT Auth');
    if (deps['cors']) features.push('CORS');
    if (deps['helmet']) features.push('Security (Helmet)');

    return features;
  }

  private detectHardhatFeatures(deps: Record<string, string>): string[] {
    const features: string[] = ['Hardhat', 'Solidity'];

    if (deps['ethers'] || deps['@ethersproject/providers']) features.push('Ethers.js');
    if (deps['@openzeppelin/contracts']) features.push('OpenZeppelin');
    if (deps['chai']) features.push('Testing (Chai)');

    return features;
  }

  private detectLibraryFeatures(deps: Record<string, string>): string[] {
    const features: string[] = [];

    if (deps['typescript']) features.push('TypeScript');
    if (deps['jest']) features.push('Jest Testing');
    if (deps['rollup'] || deps['esbuild']) features.push('Bundler');

    return features;
  }

  private detectNodeFeatures(deps: Record<string, string>): string[] {
    const features: string[] = ['Node.js'];

    if (deps['typescript']) features.push('TypeScript');
    if (deps['commander'] || deps['yargs']) features.push('CLI');
    if (deps['express']) features.push('Web Server');

    return features;
  }

  private async checkPythonProject(): Promise<boolean> {
    const requirementsTxt = await fs.pathExists(path.join(this.projectPath, 'requirements.txt'));
    const pipfile = await fs.pathExists(path.join(this.projectPath, 'Pipfile'));
    const setupPy = await fs.pathExists(path.join(this.projectPath, 'setup.py'));

    return requirementsTxt || pipfile || setupPy;
  }

  private async detectPythonFramework(): Promise<FrameworkInfo> {
    // Simplified Python detection
    return {
      name: 'Python',
      type: 'unknown',
      dependencies: {},
      devDependencies: {},
      detectedFeatures: ['Python'],
    };
  }

  private async checkJavaProject(): Promise<boolean> {
    const pomXml = await fs.pathExists(path.join(this.projectPath, 'pom.xml'));
    const buildGradle = await fs.pathExists(path.join(this.projectPath, 'build.gradle'));

    return pomXml || buildGradle;
  }

  private async detectJavaFramework(): Promise<FrameworkInfo> {
    // Simplified Java detection
    return {
      name: 'Java',
      type: 'unknown',
      dependencies: {},
      devDependencies: {},
      detectedFeatures: ['Java'],
    };
  }
}
