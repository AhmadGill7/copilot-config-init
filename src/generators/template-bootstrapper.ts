import fs from 'fs-extra';
import path from 'path';
import type { ProjectFeatures } from '../types/project-features';

interface PackageJson {
  name?: string;
  version?: string;
  scripts?: Record<string, string>;
  dependencies?: Record<string, string>;
  devDependencies?: Record<string, string>;
  [key: string]: unknown;
}

export class TemplateBootstrapper {
  private packageManager: string = 'pnpm';
  private features: ProjectFeatures = {};

  constructor(private projectPath: string) {}

  async bootstrap(templateType: string, packageManager: string = 'pnpm', features: ProjectFeatures = {}): Promise<void> {
    this.packageManager = packageManager;
    this.features = features;
    
    const templates: Record<string, () => Promise<void>> = {
      'react-vite': () => this.bootstrapReactVite(),
      'nextjs': () => this.bootstrapNextJS(),
      'express': () => this.bootstrapExpress(),
      'mern': () => this.bootstrapMERN(),
      'hardhat': () => this.bootstrapHardhat(),
      'ts-library': () => this.bootstrapTSLibrary(),
      'node-cli': () => this.bootstrapNodeCLI(),
    };

    const bootstrapFn = templates[templateType];
    if (bootstrapFn) {
      await bootstrapFn();
      // After bootstrapping base template, install feature-specific packages and files
      await this.applyFeatures();
    }
  }

  private async bootstrapReactVite(): Promise<void> {
    await this.createStructure([
      'src/components',
      'src/hooks',
      'src/utils',
      'src/assets',
      'src/styles',
      'public',
    ]);

    await this.createFile('src/App.tsx', this.getReactAppTemplate());
    await this.createFile('src/main.tsx', this.getReactMainTemplate());
    await this.createFile('src/vite-env.d.ts', '/// <reference types="vite/client" />');
    await this.createFile('index.html', this.getIndexHtmlTemplate());
    await this.createFile('vite.config.ts', this.getViteConfigTemplate());
    await this.createFile('package.json', this.getReactVitePackageJson());
    await this.createFile('tsconfig.json', this.getReactTsConfig());
  }

  private async bootstrapNextJS(): Promise<void> {
    await this.createStructure([
      'app',
      'components',
      'lib',
      'public',
      'styles',
    ]);

    await this.createFile('app/layout.tsx', this.getNextLayoutTemplate());
    await this.createFile('app/page.tsx', this.getNextPageTemplate());
    await this.createFile('next.config.js', this.getNextConfigTemplate());
    await this.createFile('package.json', this.getNextJSPackageJson());
    await this.createFile('tsconfig.json', this.getNextTsConfig());
  }

  private async bootstrapExpress(): Promise<void> {
    await this.createStructure([
      'src/controllers',
      'src/models',
      'src/routes',
      'src/middleware',
      'src/utils',
      'src/config',
    ]);

    await this.createFile('src/index.ts', this.getExpressIndexTemplate());
    await this.createFile('src/routes/index.ts', this.getExpressRoutesTemplate());
    await this.createFile('.env.example', this.getEnvExampleTemplate());
    await this.createFile('package.json', this.getExpressPackageJson());
    await this.createFile('tsconfig.json', this.getExpressTsConfig());
  }

  private async bootstrapMERN(): Promise<void> {
    await this.createStructure([
      'client/src/components',
      'client/src/pages',
      'client/public',
      'server/src/controllers',
      'server/src/models',
      'server/src/routes',
      'server/src/middleware',
    ]);

    await this.createFile('client/src/App.tsx', this.getReactAppTemplate());
    await this.createFile('server/src/index.ts', this.getExpressIndexTemplate());
    await this.createFile('package.json', this.getMERNPackageJson());
    await this.createFile('client/package.json', this.getReactVitePackageJson());
    await this.createFile('server/package.json', this.getExpressPackageJson());
  }

  private async bootstrapHardhat(): Promise<void> {
    await this.createStructure([
      'contracts',
      'scripts',
      'test',
      'ignition/modules',
    ]);

    await this.createFile('hardhat.config.ts', this.getHardhatConfigTemplate());
    await this.createFile('contracts/Lock.sol', this.getLockContractTemplate());
    await this.createFile('package.json', this.getHardhatPackageJson());
    await this.createFile('tsconfig.json', this.getHardhatTsConfig());
  }

  private async bootstrapTSLibrary(): Promise<void> {
    await this.createStructure([
      'src',
      'tests',
      'dist',
      'docs',
    ]);

    await this.createFile('src/index.ts', '// Library entry point\nexport {};\n');
    await this.createFile('package.json', this.getTSLibraryPackageJson());
    await this.createFile('tsconfig.json', this.getLibraryTsConfig());
  }

  private async bootstrapNodeCLI(): Promise<void> {
    await this.createStructure([
      'src/commands',
      'src/utils',
      'bin',
    ]);

    await this.createFile('src/cli.ts', this.getNodeCLITemplate());
    await this.createFile('bin/cli.js', '#!/usr/bin/env node\nrequire(\'../dist/cli.js\');\n');
    await this.createFile('package.json', this.getNodeCLIPackageJson());
    await this.createFile('tsconfig.json', this.getCLITsConfig());
  }

  private async createStructure(dirs: string[]): Promise<void> {
    for (const dir of dirs) {
      await fs.ensureDir(path.join(this.projectPath, dir));
    }
  }

  private async createFile(filePath: string, content: string): Promise<void> {
    const fullPath = path.join(this.projectPath, filePath);
    await fs.ensureDir(path.dirname(fullPath));
    await fs.writeFile(fullPath, content);
  }

  // Templates

  private getReactAppTemplate(): string {
    return `import React from 'react';
import './App.css';

function App() {
  return (
    <div className="App">
      <h1>Welcome to React + Vite</h1>
      <p>Start building your app!</p>
    </div>
  );
}

export default App;
`;
  }

  private getReactMainTemplate(): string {
    return `import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
`;
  }

  private getIndexHtmlTemplate(): string {
    return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>React App</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
`;
  }

  private getViteConfigTemplate(): string {
    return `import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
});
`;
  }

  private getNextLayoutTemplate(): string {
    return `export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
`;
  }

  private getNextPageTemplate(): string {
    return `export default function Home() {
  return (
    <main>
      <h1>Welcome to Next.js</h1>
      <p>Start building your app!</p>
    </main>
  );
}
`;
  }

  private getNextConfigTemplate(): string {
    return `/** @type {import('next').NextConfig} */
const nextConfig = {};

module.exports = nextConfig;
`;
  }

  private getExpressIndexTemplate(): string {
    return `import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import routes from './routes';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.use('/api', routes);

app.listen(PORT, () => {
  console.log(\`Server running on port \${PORT}\`);
});
`;
  }

  private getExpressRoutesTemplate(): string {
    return `import { Router } from 'express';

const router = Router();

router.get('/health', (req, res) => {
  res.json({ status: 'OK' });
});

export default router;
`;
  }

  private getEnvExampleTemplate(): string {
    return `PORT=3000
NODE_ENV=development
DATABASE_URL=
JWT_SECRET=
`;
  }

  private getHardhatConfigTemplate(): string {
    return `import { HardhatUserConfig } from "hardhat/config";
import "@nomicfoundation/hardhat-toolbox";

const config: HardhatUserConfig = {
  solidity: "0.8.19",
};

export default config;
`;
  }

  private getLockContractTemplate(): string {
    return `// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

contract Lock {
    uint public unlockTime;
    address payable public owner;

    event Withdrawal(uint amount, uint when);

    constructor(uint _unlockTime) payable {
        require(
            block.timestamp < _unlockTime,
            "Unlock time should be in the future"
        );

        unlockTime = _unlockTime;
        owner = payable(msg.sender);
    }

    function withdraw() public {
        require(block.timestamp >= unlockTime, "You can't withdraw yet");
        require(msg.sender == owner, "You aren't the owner");

        emit Withdrawal(address(this).balance, block.timestamp);

        owner.transfer(address(this).balance);
    }
}
`;
  }

  private getNodeCLITemplate(): string {
    return `#!/usr/bin/env node

import { Command } from 'commander';

const program = new Command();

program
  .name('my-cli')
  .description('CLI tool description')
  .version('1.0.0');

program
  .command('hello')
  .description('Say hello')
  .action(() => {
    console.log('Hello, World!');
  });

program.parse();
`;
  }

  // Package.json templates

  private getReactVitePackageJson(): string {
    const lockFile = this.packageManager === 'pnpm' ? 'pnpm-lock.yaml' : this.packageManager === 'yarn' ? 'yarn.lock' : 'package-lock.json';
    
    return JSON.stringify({
      name: 'react-vite-app',
      private: true,
      version: '0.0.0',
      type: 'module',
      scripts: {
        dev: 'vite',
        build: 'tsc && vite build',
        lint: 'eslint . --ext ts,tsx --report-unused-disable-directives --max-warnings 0',
        preview: 'vite preview',
      },
      dependencies: {
        react: '^18.3.1',
        'react-dom': '^18.3.1',
      },
      devDependencies: {
        '@types/react': '^18.3.12',
        '@types/react-dom': '^18.3.1',
        '@typescript-eslint/eslint-plugin': '^8.8.1',
        '@typescript-eslint/parser': '^8.8.1',
        '@vitejs/plugin-react': '^4.3.3',
        eslint: '^9.12.0',
        'eslint-plugin-react-hooks': '^5.0.0',
        'eslint-plugin-react-refresh': '^0.4.13',
        typescript: '^5.6.3',
        vite: '^5.4.9',
      },
      packageManager: `${this.packageManager}@latest`,
      lockfileVersion: lockFile,
    }, null, 2);
  }

  private getNextJSPackageJson(): string {
    return JSON.stringify({
      name: 'nextjs-app',
      version: '0.1.0',
      private: true,
      scripts: {
        dev: 'next dev',
        build: 'next build',
        start: 'next start',
        lint: 'next lint',
      },
      dependencies: {
        react: '^18.3.1',
        'react-dom': '^18.3.1',
        next: '^15.0.3',
      },
      devDependencies: {
        '@types/node': '^22',
        '@types/react': '^18',
        '@types/react-dom': '^18',
        eslint: '^9',
        'eslint-config-next': '^15.0.3',
        typescript: '^5.6.3',
      },
      packageManager: `${this.packageManager}@latest`,
    }, null, 2);
  }

  private getExpressPackageJson(): string {
    return JSON.stringify({
      name: 'express-api',
      version: '1.0.0',
      description: 'Express API server',
      main: 'dist/index.js',
      scripts: {
        dev: 'ts-node-dev --respawn src/index.ts',
        build: 'tsc',
        start: 'node dist/index.js',
        lint: 'eslint src --ext .ts',
        test: 'jest',
      },
      dependencies: {
        express: '^4.21.1',
        cors: '^2.8.5',
        dotenv: '^16.4.5',
      },
      devDependencies: {
        '@types/express': '^5.0.0',
        '@types/cors': '^2.8.17',
        '@types/node': '^22.7.5',
        '@typescript-eslint/eslint-plugin': '^8.8.1',
        '@typescript-eslint/parser': '^8.8.1',
        eslint: '^9.12.0',
        'ts-node-dev': '^2.0.0',
        typescript: '^5.6.3',
      },
      packageManager: `${this.packageManager}@latest`,
    }, null, 2);
  }

  private getMERNPackageJson(): string {
    return JSON.stringify({
      name: 'mern-app',
      version: '1.0.0',
      description: 'MERN Stack Application',
      scripts: {
        'dev:client': `cd client && ${this.packageManager} run dev`,
        'dev:server': `cd server && ${this.packageManager} run dev`,
        dev: `${this.packageManager === 'npm' ? 'npm-run-all' : 'run-p'} dev:*`,
        'build:client': `cd client && ${this.packageManager} run build`,
        'build:server': `cd server && ${this.packageManager} run build`,
        build: `${this.packageManager} run build:client && ${this.packageManager} run build:server`,
        'install:all': `${this.packageManager} install && cd client && ${this.packageManager} install && cd ../server && ${this.packageManager} install`,
      },
      packageManager: `${this.packageManager}@latest`,
    }, null, 2);
  }

  private getHardhatPackageJson(): string {
    return JSON.stringify({
      name: 'hardhat-project',
      version: '1.0.0',
      description: 'Hardhat Smart Contract Project',
      scripts: {
        compile: 'hardhat compile',
        test: 'hardhat test',
        deploy: 'hardhat run scripts/deploy.ts',
        node: 'hardhat node',
      },
      devDependencies: {
        '@nomicfoundation/hardhat-toolbox': '^5.0.0',
        '@types/node': '^22.7.5',
        hardhat: '^2.22.15',
        typescript: '^5.6.3',
      },
      packageManager: `${this.packageManager}@latest`,
    }, null, 2);
  }

  private getTSLibraryPackageJson(): string {
    return JSON.stringify({
      name: 'typescript-library',
      version: '1.0.0',
      description: 'A TypeScript library',
      main: 'dist/index.js',
      types: 'dist/index.d.ts',
      scripts: {
        build: 'tsc',
        dev: 'tsc --watch',
        lint: 'eslint src --ext .ts',
        test: 'jest',
        prepublishOnly: `${this.packageManager} run build`,
      },
      devDependencies: {
        '@types/jest': '^29.5.13',
        '@types/node': '^22.7.5',
        '@typescript-eslint/eslint-plugin': '^8.8.1',
        '@typescript-eslint/parser': '^8.8.1',
        eslint: '^9.12.0',
        jest: '^29.7.0',
        'ts-jest': '^29.2.5',
        typescript: '^5.6.3',
      },
      packageManager: `${this.packageManager}@latest`,
    }, null, 2);
  }

  private getNodeCLIPackageJson(): string {
    return JSON.stringify({
      name: 'node-cli-tool',
      version: '1.0.0',
      description: 'Node.js CLI Tool',
      main: 'dist/cli.js',
      bin: {
        'my-cli': './bin/cli.js',
      },
      scripts: {
        build: 'tsc',
        dev: 'tsc --watch',
        lint: 'eslint src --ext .ts',
        test: 'jest',
        prepublishOnly: `${this.packageManager} run build`,
      },
      dependencies: {
        commander: '^12.1.0',
        chalk: '^5.3.0',
        inquirer: '^10.2.2',
      },
      devDependencies: {
        '@types/node': '^22.7.5',
        '@types/inquirer': '^9.0.7',
        '@typescript-eslint/eslint-plugin': '^8.8.1',
        '@typescript-eslint/parser': '^8.8.1',
        eslint: '^9.12.0',
        typescript: '^5.6.3',
      },
      packageManager: `${this.packageManager}@latest`,
    }, null, 2);
  }

  // TypeScript config templates

  private getReactTsConfig(): string {
    return JSON.stringify({
      compilerOptions: {
        target: 'ES2020',
        useDefineForClassFields: true,
        lib: ['ES2020', 'DOM', 'DOM.Iterable'],
        module: 'ESNext',
        skipLibCheck: true,
        moduleResolution: 'bundler',
        allowImportingTsExtensions: true,
        resolveJsonModule: true,
        isolatedModules: true,
        noEmit: true,
        jsx: 'react-jsx',
        strict: true,
        noUnusedLocals: true,
        noUnusedParameters: true,
        noFallthroughCasesInSwitch: true,
      },
      include: ['src'],
      references: [{ path: './tsconfig.node.json' }],
    }, null, 2);
  }

  private getNextTsConfig(): string {
    return JSON.stringify({
      compilerOptions: {
        lib: ['dom', 'dom.iterable', 'esnext'],
        allowJs: true,
        skipLibCheck: true,
        strict: true,
        noEmit: true,
        esModuleInterop: true,
        module: 'esnext',
        moduleResolution: 'bundler',
        resolveJsonModule: true,
        isolatedModules: true,
        jsx: 'preserve',
        incremental: true,
        plugins: [{ name: 'next' }],
        paths: { '@/*': ['./*'] },
      },
      include: ['next-env.d.ts', '**/*.ts', '**/*.tsx', '.next/types/**/*.ts'],
      exclude: ['node_modules'],
    }, null, 2);
  }

  private getExpressTsConfig(): string {
    return JSON.stringify({
      compilerOptions: {
        target: 'ES2020',
        module: 'commonjs',
        lib: ['ES2020'],
        outDir: './dist',
        rootDir: './src',
        strict: true,
        esModuleInterop: true,
        skipLibCheck: true,
        forceConsistentCasingInFileNames: true,
        resolveJsonModule: true,
        moduleResolution: 'node',
      },
      include: ['src/**/*'],
      exclude: ['node_modules', 'dist'],
    }, null, 2);
  }

  private getHardhatTsConfig(): string {
    return JSON.stringify({
      compilerOptions: {
        target: 'es2020',
        module: 'commonjs',
        esModuleInterop: true,
        forceConsistentCasingInFileNames: true,
        strict: true,
        skipLibCheck: true,
        resolveJsonModule: true,
      },
      include: ['./scripts', './test', './typechain-types'],
      files: ['./hardhat.config.ts'],
    }, null, 2);
  }

  private getLibraryTsConfig(): string {
    return JSON.stringify({
      compilerOptions: {
        target: 'ES2020',
        module: 'commonjs',
        lib: ['ES2020'],
        declaration: true,
        outDir: './dist',
        rootDir: './src',
        strict: true,
        esModuleInterop: true,
        skipLibCheck: true,
        forceConsistentCasingInFileNames: true,
        resolveJsonModule: true,
        moduleResolution: 'node',
      },
      include: ['src/**/*'],
      exclude: ['node_modules', 'dist', 'tests'],
    }, null, 2);
  }

  private getCLITsConfig(): string {
    return JSON.stringify({
      compilerOptions: {
        target: 'ES2020',
        module: 'commonjs',
        lib: ['ES2020'],
        outDir: './dist',
        rootDir: './src',
        strict: true,
        esModuleInterop: true,
        skipLibCheck: true,
        forceConsistentCasingInFileNames: true,
        resolveJsonModule: true,
        moduleResolution: true,
      },
      include: ['src/**/*'],
      exclude: ['node_modules', 'dist'],
    }, null, 2);
  }

  // Apply selected features to the project
  private async applyFeatures(): Promise<void> {
    const packageJson = await this.readPackageJson();
    
    // Ensure dependencies objects exist
    if (!packageJson.dependencies) packageJson.dependencies = {};
    if (!packageJson.devDependencies) packageJson.devDependencies = {};
    if (!packageJson.scripts) packageJson.scripts = {};
    
    const envVars: string[] = [];
    const postInstructions: string[] = [];

    // Apply authentication
    if (this.features.auth && this.features.auth !== 'none') {
      await this.applyAuthFeature(this.features.auth, packageJson, envVars, postInstructions);
    }

    // Apply database + ORM
    if (this.features.database && this.features.database !== 'none') {
      await this.applyDatabaseFeature(this.features.database, this.features.orm, packageJson, envVars, postInstructions);
    }

    // Apply UI library
    if (this.features.uiLibrary && this.features.uiLibrary !== 'none') {
      await this.applyUILibraryFeature(this.features.uiLibrary, packageJson, postInstructions);
    }

    // Apply state management
    if (this.features.stateManagement && this.features.stateManagement !== 'none') {
      await this.applyStateManagementFeature(this.features.stateManagement, packageJson);
    }

    // Apply API layer
    if (this.features.apiLayer && this.features.apiLayer !== 'none') {
      await this.applyAPILayerFeature(this.features.apiLayer, packageJson);
    }

    // Apply testing
    if (this.features.testing && this.features.testing !== 'none') {
      await this.applyTestingFeature(this.features.testing, packageJson);
    }

    // Apply additional features
    if (this.features.additionalFeatures && this.features.additionalFeatures.length > 0) {
      await this.applyAdditionalFeatures(this.features.additionalFeatures, packageJson, envVars);
    }

    // Write updated package.json
    await this.writePackageJson(packageJson);

    // Create .env.example file
    if (envVars.length > 0) {
      await this.createFile('.env.example', envVars.join('\n'));
      await this.createFile('.env', envVars.join('\n'));
    }

    // Create SETUP.md with post-installation instructions
    if (postInstructions.length > 0) {
      const setupContent = `# Setup Instructions\n\n` +
        `This file contains additional setup steps for your project features.\n\n` +
        postInstructions.map((instruction, i) => `## Step ${i + 1}\n\n${instruction}\n\n`).join('');
      await this.createFile('SETUP.md', setupContent);
    }
  }

  private async readPackageJson(): Promise<PackageJson> {
    const packageJsonPath = path.join(this.projectPath, 'package.json');
    return await fs.readJSON(packageJsonPath);
  }

  private async writePackageJson(packageJson: PackageJson): Promise<void> {
    const packageJsonPath = path.join(this.projectPath, 'package.json');
    await fs.writeJSON(packageJsonPath, packageJson, { spaces: 2 });
  }

  private async applyAuthFeature(
    auth: string,
    packageJson: PackageJson,
    envVars: string[],
    postInstructions: string[]
  ): Promise<void> {
    switch (auth) {
      case 'nextauth':
        packageJson.dependencies!['next-auth'] = '^5.0.0-beta.25';
        envVars.push(
          `# NextAuth.js`,
          `AUTH_SECRET=your-secret-here # Generate with: openssl rand -base64 32`,
          `NEXTAUTH_URL=http://localhost:3000`,
          ``
        );
        postInstructions.push(
          `**Configure NextAuth.js**\n\n` +
          `1. Visit https://authjs.dev for detailed setup instructions\n` +
          `2. Configure your providers in the auth configuration file\n` +
          `3. Add authentication middleware to your app`
        );
        break;

      case 'clerk':
        packageJson.dependencies!['@clerk/nextjs'] = '^6.11.0';
        envVars.push(
          `# Clerk Authentication`,
          `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your-publishable-key`,
          `CLERK_SECRET_KEY=your-secret-key`,
          `NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in`,
          `NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up`,
          ``
        );
        postInstructions.push(
          `**Setup Clerk**\n\n` +
          `1. Sign up at https://clerk.com\n` +
          `2. Create a new application\n` +
          `3. Copy your API keys to .env\n` +
          `4. Wrap your app with ClerkProvider`
        );
        break;

      case 'better-auth':
        packageJson.dependencies!['better-auth'] = '^1.1.3';
        envVars.push(
          `# Better Auth`,
          `BETTER_AUTH_SECRET=your-secret-here # Generate a secure random string`,
          `BETTER_AUTH_URL=http://localhost:3000`,
          ``
        );
        postInstructions.push(
          `**Setup Better Auth**\n\n` +
          `1. Visit https://better-auth.com for configuration\n` +
          `2. Configure your auth strategy\n` +
          `3. Create auth API routes`
        );
        break;
    }
  }

  private async applyDatabaseFeature(
    database: string,
    orm: string | undefined,
    packageJson: PackageJson,
    envVars: string[],
    postInstructions: string[]
  ): Promise<void> {
    // Apply database-specific packages
    if (orm === 'prisma') {
      packageJson.dependencies!['@prisma/client'] = '^6.1.0';
      packageJson.devDependencies!['prisma'] = '^6.1.0';
      packageJson.scripts!['db:generate'] = 'prisma generate';
      packageJson.scripts!['db:push'] = 'prisma db push';
      packageJson.scripts!['db:migrate'] = 'prisma migrate dev';
      packageJson.scripts!['db:studio'] = 'prisma studio';

      // Create prisma directory and schema
      await this.createStructure(['prisma']);
      await this.createFile('prisma/schema.prisma', this.getPrismaSchemaTemplate(database));

      envVars.push(
        `# Database`,
        `DATABASE_URL="${this.getDatabaseUrl(database)}"`,
        ``
      );

      postInstructions.push(
        `**Setup Prisma**\n\n` +
        `1. Update your DATABASE_URL in .env\n` +
        `2. Run: ${this.packageManager} run db:push\n` +
        `3. Run: ${this.packageManager} run db:generate\n` +
        `4. Use Prisma Studio: ${this.packageManager} run db:studio`
      );
    } else if (orm === 'drizzle') {
      packageJson.dependencies!['drizzle-orm'] = '^0.36.4';
      if (database === 'postgresql') {
        packageJson.dependencies!['postgres'] = '^3.4.5';
      }
      packageJson.devDependencies!['drizzle-kit'] = '^0.30.1';
      packageJson.scripts!['db:generate'] = 'drizzle-kit generate';
      packageJson.scripts!['db:push'] = 'drizzle-kit push';
      packageJson.scripts!['db:studio'] = 'drizzle-kit studio';

      await this.createStructure(['drizzle']);
      await this.createFile('drizzle/schema.ts', this.getDrizzleSchemaTemplate(database));
      await this.createFile('drizzle.config.ts', this.getDrizzleConfigTemplate(database));

      envVars.push(
        `# Database`,
        `DATABASE_URL="${this.getDatabaseUrl(database)}"`,
        ``
      );

      postInstructions.push(
        `**Setup Drizzle**\n\n` +
        `1. Update your DATABASE_URL in .env\n` +
        `2. Run: ${this.packageManager} run db:generate\n` +
        `3. Run: ${this.packageManager} run db:push`
      );
    } else if (orm === 'mongoose') {
      packageJson.dependencies!['mongoose'] = '^8.9.3';
      envVars.push(
        `# MongoDB`,
        `MONGODB_URI="mongodb://localhost:27017/mydb"`,
        ``
      );

      await this.createFile('lib/db.ts', this.getMongooseConnectionTemplate());

      postInstructions.push(
        `**Setup MongoDB**\n\n` +
        `1. Install MongoDB or use MongoDB Atlas\n` +
        `2. Update MONGODB_URI in .env\n` +
        `3. Import the connection in your app`
      );
    }
  }

  private async applyUILibraryFeature(
    uiLibrary: string,
    packageJson: PackageJson,
    postInstructions: string[]
  ): Promise<void> {
    switch (uiLibrary) {
      case 'shadcn-ui':
        packageJson.dependencies!['@radix-ui/react-icons'] = '^1.3.2';
        packageJson.dependencies!['class-variance-authority'] = '^0.7.1';
        packageJson.dependencies!['clsx'] = '^2.1.1';
        packageJson.dependencies!['tailwind-merge'] = '^2.6.0';
        packageJson.dependencies!['lucide-react'] = '^0.468.0';

        postInstructions.push(
          `**Setup shadcn/ui**\n\n` +
          `1. Run: npx shadcn@latest init\n` +
          `2. Follow the prompts to configure\n` +
          `3. Add components: npx shadcn@latest add button`
        );
        break;

      case 'material-ui':
        packageJson.dependencies!['@mui/material'] = '^6.1.10';
        packageJson.dependencies!['@emotion/react'] = '^11.14.0';
        packageJson.dependencies!['@emotion/styled'] = '^11.14.0';
        packageJson.dependencies!['@mui/icons-material'] = '^6.1.10';
        break;

      case 'chakra-ui':
        packageJson.dependencies!['@chakra-ui/react'] = '^2.10.4';
        packageJson.dependencies!['@emotion/react'] = '^11.14.0';
        packageJson.dependencies!['@emotion/styled'] = '^11.14.0';
        packageJson.dependencies!['framer-motion'] = '^11.14.4';
        break;

      case 'mantine':
        packageJson.dependencies!['@mantine/core'] = '^7.15.1';
        packageJson.dependencies!['@mantine/hooks'] = '^7.15.1';
        break;
    }
  }

  private async applyStateManagementFeature(
    stateManagement: string,
    packageJson: PackageJson
  ): Promise<void> {
    switch (stateManagement) {
      case 'zustand':
        packageJson.dependencies!['zustand'] = '^5.0.2';
        await this.createStructure(['store']);
        await this.createFile('store/index.ts', this.getZustandStoreTemplate());
        break;

      case 'redux-toolkit':
        packageJson.dependencies!['@reduxjs/toolkit'] = '^2.4.0';
        packageJson.dependencies!['react-redux'] = '^9.2.0';
        await this.createStructure(['store']);
        await this.createFile('store/index.ts', this.getReduxStoreTemplate());
        break;

      case 'tanstack-query':
        packageJson.dependencies!['@tanstack/react-query'] = '^5.62.11';
        packageJson.devDependencies!['@tanstack/react-query-devtools'] = '^5.62.11';
        break;
    }
  }

  private async applyAPILayerFeature(
    apiLayer: string,
    packageJson: PackageJson
  ): Promise<void> {
    switch (apiLayer) {
      case 'trpc':
        packageJson.dependencies!['@trpc/server'] = '^11.0.0-rc.697';
        packageJson.dependencies!['@trpc/client'] = '^11.0.0-rc.697';
        packageJson.dependencies!['@trpc/react-query'] = '^11.0.0-rc.697';
        packageJson.dependencies!['@trpc/next'] = '^11.0.0-rc.697';
        break;

      case 'graphql':
        packageJson.dependencies!['graphql'] = '^16.10.0';
        packageJson.dependencies!['@apollo/client'] = '^3.12.3';
        packageJson.dependencies!['graphql-tag'] = '^2.12.6';
        break;
    }
  }

  private async applyTestingFeature(
    testing: string,
    packageJson: PackageJson
  ): Promise<void> {
    switch (testing) {
      case 'vitest':
      case 'all':
        packageJson.devDependencies!['vitest'] = '^2.1.8';
        packageJson.devDependencies!['@testing-library/react'] = '^16.1.0';
        packageJson.devDependencies!['@testing-library/user-event'] = '^14.5.2';
        packageJson.devDependencies!['jsdom'] = '^25.0.1';
        packageJson.scripts!['test'] = 'vitest';
        packageJson.scripts!['test:ui'] = 'vitest --ui';
        packageJson.scripts!['test:coverage'] = 'vitest --coverage';
        
        await this.createFile('vitest.config.ts', this.getVitestConfigTemplate());
        if (testing === 'all') {
          packageJson.devDependencies!['@playwright/test'] = '^1.49.1';
          packageJson.scripts!['test:e2e'] = 'playwright test';
          await this.createFile('playwright.config.ts', this.getPlaywrightConfigTemplate());
        }
        break;

      case 'playwright':
        packageJson.devDependencies!['@playwright/test'] = '^1.49.1';
        packageJson.scripts!['test:e2e'] = 'playwright test';
        await this.createFile('playwright.config.ts', this.getPlaywrightConfigTemplate());
        break;

      case 'cypress':
        packageJson.devDependencies!['cypress'] = '^13.17.0';
        packageJson.scripts!['test:e2e'] = 'cypress open';
        await this.createFile('cypress.config.ts', this.getCypressConfigTemplate());
        break;
    }
  }

  private async applyAdditionalFeatures(
    features: string[],
    packageJson: PackageJson,
    envVars: string[]
  ): Promise<void> {
    for (const feature of features) {
      switch (feature) {
        case 'eslint':
          packageJson.devDependencies!['eslint'] = '^9.17.0';
          packageJson.devDependencies!['@typescript-eslint/eslint-plugin'] = '^8.20.0';
          packageJson.devDependencies!['@typescript-eslint/parser'] = '^8.20.0';
          packageJson.scripts!['lint'] = 'eslint . --ext .ts,.tsx';
          break;

        case 'prettier':
          packageJson.devDependencies!['prettier'] = '^3.4.2';
          packageJson.scripts!['format'] = 'prettier --write "**/*.{ts,tsx,json,md}"';
          await this.createFile('.prettierrc', this.getPrettierConfig());
          break;

        case 'husky':
          packageJson.devDependencies!['husky'] = '^9.1.7';
          packageJson.scripts!['prepare'] = 'husky install';
          break;

        case 'sentry':
          packageJson.dependencies!['@sentry/nextjs'] = '^8.46.0';
          envVars.push(`# Sentry`, `SENTRY_DSN=`, ``);
          break;

        case 'i18n':
          packageJson.dependencies!['next-intl'] = '^3.27.2';
          break;

        case 'env-validation':
          packageJson.dependencies!['zod'] = '^3.24.1';
          await this.createFile('lib/env.ts', this.getEnvValidationTemplate());
          break;
      }
    }
  }

  // Helper method templates
  private getDatabaseUrl(database: string): string {
    const urls: Record<string, string> = {
      postgresql: 'postgresql://user:password@localhost:5432/mydb',
      mysql: 'mysql://user:password@localhost:3306/mydb',
      mongodb: 'mongodb://localhost:27017/mydb',
      sqlite: 'file:./dev.db',
      supabase: 'postgresql://postgres:password@db.xxxxx.supabase.co:5432/postgres',
      planetscale: 'mysql://user:password@host.connect.psdb.cloud/database?sslaccept=strict',
      turso: 'libsql://your-database.turso.io',
    };
    return urls[database] || 'postgresql://localhost:5432/mydb';
  }

  private getPrismaSchemaTemplate(database: string): string {
    const provider = database === 'mongodb' ? 'mongodb' : database === 'mysql' ? 'mysql' : 'postgresql';
    return `// Prisma schema file

generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "${provider}"
  url      = env("DATABASE_URL")
}

model User {
  id        String   @id @default(auto()) @map("_id") @db.ObjectId
  email     String   @unique
  name      String?
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}
`;
  }

  private getDrizzleSchemaTemplate(_database: string): string {
    return `import { pgTable, serial, text, timestamp } from 'drizzle-orm/pg-core';

export const users = pgTable('users', {
  id: serial('id').primaryKey(),
  email: text('email').notNull().unique(),
  name: text('name'),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});
`;
  }

  private getDrizzleConfigTemplate(_database: string): string {
    return `import type { Config } from 'drizzle-kit';

export default {
  schema: './drizzle/schema.ts',
  out: './drizzle/migrations',
  dialect: 'postgresql',
  dbCredentials: {
    url: process.env.DATABASE_URL!,
  },
} satisfies Config;
`;
  }

  private getMongooseConnectionTemplate(): string {
    return `import mongoose from 'mongoose';

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/mydb';

if (!MONGODB_URI) {
  throw new Error('Please define the MONGODB_URI environment variable');
}

let cached = global.mongoose;

if (!cached) {
  cached = global.mongoose = { conn: null, promise: null };
}

async function dbConnect() {
  if (cached.conn) {
    return cached.conn;
  }

  if (!cached.promise) {
    cached.promise = mongoose.connect(MONGODB_URI).then((mongoose) => {
      return mongoose;
    });
  }

  cached.conn = await cached.promise;
  return cached.conn;
}

export default dbConnect;
`;
  }

  private getZustandStoreTemplate(): string {
    return `import { create } from 'zustand';

interface Store {
  count: number;
  increment: () => void;
  decrement: () => void;
}

export const useStore = create<Store>((set) => ({
  count: 0,
  increment: () => set((state) => ({ count: state.count + 1 })),
  decrement: () => set((state) => ({ count: state.count - 1 })),
}));
`;
  }

  private getReduxStoreTemplate(): string {
    return `import { configureStore } from '@reduxjs/toolkit';

export const store = configureStore({
  reducer: {
    // Add your reducers here
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
`;
  }

  private getVitestConfigTemplate(): string {
    return `import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/test/setup.ts',
  },
});
`;
  }

  private getPlaywrightConfigTemplate(): string {
    return `import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: 'html',
  use: {
    baseURL: 'http://localhost:3000',
    trace: 'on-first-retry',
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } },
  ],
  webServer: {
    command: 'npm run dev',
    url: 'http://localhost:3000',
    reuseExistingServer: !process.env.CI,
  },
});
`;
  }

  private getCypressConfigTemplate(): string {
    return `import { defineConfig } from 'cypress';

export default defineConfig({
  e2e: {
    baseUrl: 'http://localhost:3000',
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});
`;
  }

  private getPrettierConfig(): string {
    return JSON.stringify({
      semi: true,
      trailingComma: 'es5',
      singleQuote: true,
      printWidth: 100,
      tabWidth: 2,
    }, null, 2);
  }

  private getEnvValidationTemplate(): string {
    return `import { z } from 'zod';

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'production', 'test']),
  DATABASE_URL: z.string().url(),
  // Add more environment variables here
});

export const env = envSchema.parse(process.env);
`;
  }
}
