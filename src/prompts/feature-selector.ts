import inquirer from 'inquirer'
import type {
  ProjectFeatures,
  AuthOption,
  DatabaseOption,
  OrmOption,
  UILibraryOption,
  StateManagementOption,
  APILayerOption,
  TestingOption,
  AdditionalFeature,
} from '../types/project-features'

export class FeatureSelector {
  async promptForFeatures(projectType: string): Promise<ProjectFeatures> {
    const features: ProjectFeatures = {}

    // Different question flows based on project type
    if (this.requiresAuth(projectType)) {
      features.auth = await this.selectAuth()
    }

    if (this.requiresDatabase(projectType)) {
      const { database, orm } = await this.selectDatabaseAndORM()
      features.database = database
      features.orm = orm
    }

    if (this.requiresUI(projectType)) {
      features.uiLibrary = await this.selectUILibrary()
    }

    if (this.requiresStateManagement(projectType)) {
      features.stateManagement = await this.selectStateManagement()
    }

    if (this.requiresAPILayer(projectType)) {
      features.apiLayer = await this.selectAPILayer()
    }

    if (this.requiresTesting(projectType)) {
      features.testing = await this.selectTesting()
    }

    features.additionalFeatures = await this.selectAdditionalFeatures()

    return features
  }

  private async selectAuth(): Promise<AuthOption> {
    const { auth } = await inquirer.prompt([
      {
        type: 'list',
        name: 'auth',
        message: '🔐 Which authentication solution would you like to use?',
        choices: [
          { name: 'None (I\'ll add it later)', value: 'none' },
          { name: 'NextAuth.js (Auth.js) - OAuth, credentials, magic links', value: 'nextauth' },
          { name: 'Clerk - Complete auth platform with UI components', value: 'clerk' },
          { name: 'Better Auth - Lightweight, flexible auth library', value: 'better-auth' },
          { name: 'Lucia - TypeScript-first auth library', value: 'lucia' },
          { name: 'Supabase Auth - Built-in with Supabase', value: 'supabase-auth' },
        ],
      },
    ])
    return auth
  }

  private async selectDatabaseAndORM(): Promise<{ database: DatabaseOption; orm?: OrmOption }> {
    const { database } = await inquirer.prompt([
      {
        type: 'list',
        name: 'database',
        message: '🗄️  Which database would you like to use?',
        choices: [
          { name: 'None (I\'ll add it later)', value: 'none' },
          { name: 'PostgreSQL - Powerful, open source relational database', value: 'postgresql' },
          { name: 'MySQL - Popular relational database', value: 'mysql' },
          { name: 'MongoDB - NoSQL document database', value: 'mongodb' },
          { name: 'SQLite - Lightweight file-based database', value: 'sqlite' },
          { name: 'Supabase - PostgreSQL with realtime and auth', value: 'supabase' },
          { name: 'PlanetScale - MySQL-compatible serverless database', value: 'planetscale' },
          { name: 'Turso - SQLite for the edge', value: 'turso' },
        ],
      },
    ])

    if (database === 'none') {
      return { database }
    }

    // Select ORM based on database
    const ormChoices = this.getORMChoices(database)
    if (ormChoices.length === 0) {
      return { database }
    }

    const { orm } = await inquirer.prompt([
      {
        type: 'list',
        name: 'orm',
        message: '🔧 Which ORM/Query Builder would you like to use?',
        choices: ormChoices,
      },
    ])

    return { database, orm }
  }

  private getORMChoices(database: DatabaseOption): Array<{ name: string; value: OrmOption }> {
    const allChoices = {
      prisma: { name: 'Prisma - Modern ORM with excellent TypeScript support', value: 'prisma' as OrmOption },
      drizzle: { name: 'Drizzle - Lightweight TypeScript ORM', value: 'drizzle' as OrmOption },
      typeorm: { name: 'TypeORM - Enterprise ORM for TypeScript', value: 'typeorm' as OrmOption },
      mongoose: { name: 'Mongoose - MongoDB ODM', value: 'mongoose' as OrmOption },
      kysely: { name: 'Kysely - Type-safe SQL query builder', value: 'kysely' as OrmOption },
    }

    // Return appropriate ORMs based on database
    switch (database) {
      case 'mongodb':
        return [allChoices.mongoose, allChoices.prisma]
      case 'postgresql':
      case 'mysql':
      case 'sqlite':
      case 'planetscale':
      case 'turso':
        return [allChoices.prisma, allChoices.drizzle, allChoices.kysely, allChoices.typeorm]
      case 'supabase':
        return [allChoices.prisma, allChoices.drizzle]
      default:
        return []
    }
  }

  private async selectUILibrary(): Promise<UILibraryOption> {
    const { uiLibrary } = await inquirer.prompt([
      {
        type: 'list',
        name: 'uiLibrary',
        message: '🎨 Which UI component library would you like to use?',
        choices: [
          { name: 'None (Custom styling)', value: 'none' },
          { name: 'shadcn/ui - Copy-paste components with Radix UI & Tailwind', value: 'shadcn-ui' },
          { name: 'Material-UI (MUI) - Google Material Design', value: 'material-ui' },
          { name: 'Chakra UI - Simple, modular components', value: 'chakra-ui' },
          { name: 'Ant Design - Enterprise-grade components', value: 'ant-design' },
          { name: 'Mantine - Modern React components', value: 'mantine' },
          { name: 'Radix UI (headless) - Unstyled accessible components', value: 'radix-ui' },
        ],
      },
    ])
    return uiLibrary
  }

  private async selectStateManagement(): Promise<StateManagementOption> {
    const { stateManagement } = await inquirer.prompt([
      {
        type: 'list',
        name: 'stateManagement',
        message: '📊 Which state management solution would you like?',
        choices: [
          { name: 'None (React Context/useState)', value: 'none' },
          { name: 'Zustand - Simple, fast state management', value: 'zustand' },
          { name: 'Redux Toolkit - Industry standard', value: 'redux-toolkit' },
          { name: 'Jotai - Atomic state management', value: 'jotai' },
          { name: 'Recoil - Facebook\'s state library', value: 'recoil' },
          { name: 'TanStack Query - Server state management', value: 'tanstack-query' },
        ],
      },
    ])
    return stateManagement
  }

  private async selectAPILayer(): Promise<APILayerOption> {
    const { apiLayer } = await inquirer.prompt([
      {
        type: 'list',
        name: 'apiLayer',
        message: '🌐 Which API approach would you like to use?',
        choices: [
          { name: 'None (fetch/axios)', value: 'none' },
          { name: 'tRPC - End-to-end typesafe APIs', value: 'trpc' },
          { name: 'GraphQL - Query language for APIs', value: 'graphql' },
          { name: 'REST API - Traditional HTTP endpoints', value: 'rest' },
          { name: 'Server Actions (Next.js 14+)', value: 'server-actions' },
        ],
      },
    ])
    return apiLayer
  }

  private async selectTesting(): Promise<TestingOption> {
    const { testing } = await inquirer.prompt([
      {
        type: 'list',
        name: 'testing',
        message: '🧪 Which testing framework would you like?',
        choices: [
          { name: 'None (I\'ll add it later)', value: 'none' },
          { name: 'Vitest - Fast Vite-powered unit tests', value: 'vitest' },
          { name: 'Jest - Popular testing framework', value: 'jest' },
          { name: 'Playwright - E2E testing', value: 'playwright' },
          { name: 'Cypress - E2E testing', value: 'cypress' },
          { name: 'All (Vitest + Playwright)', value: 'all' },
        ],
      },
    ])
    return testing
  }

  private async selectAdditionalFeatures(): Promise<AdditionalFeature[]> {
    const { features } = await inquirer.prompt([
      {
        type: 'checkbox',
        name: 'features',
        message: '✨ Select additional features to include:',
        choices: [
          { name: 'ESLint - Code linting', value: 'eslint', checked: true },
          { name: 'Prettier - Code formatting', value: 'prettier', checked: true },
          { name: 'Husky - Git hooks', value: 'husky' },
          { name: 'Commitlint - Commit message linting', value: 'commitlint' },
          { name: 'Lint-staged - Run linters on staged files', value: 'lint-staged' },
          { name: 'Sentry - Error tracking', value: 'sentry' },
          { name: 'Analytics - Google Analytics/Plausible', value: 'analytics' },
          { name: 'i18n - Internationalization', value: 'i18n' },
          { name: 'PWA - Progressive Web App', value: 'pwa' },
          { name: 'Docker - Containerization', value: 'docker' },
          { name: 'GitHub Actions - CI/CD', value: 'github-actions', checked: true },
          { name: 'Storybook - Component documentation', value: 'storybook' },
          { name: 'Environment Validation - Zod env validation', value: 'env-validation', checked: true },
        ],
      },
    ])
    return features
  }

  // Helper methods to determine which features to prompt for
  private requiresAuth(projectType: string): boolean {
    return ['nextjs', 'react-vite', 'mern'].includes(projectType)
  }

  private requiresDatabase(projectType: string): boolean {
    return ['nextjs', 'express', 'mern'].includes(projectType)
  }

  private requiresUI(projectType: string): boolean {
    return ['react-vite', 'nextjs', 'mern'].includes(projectType)
  }

  private requiresStateManagement(projectType: string): boolean {
    return ['react-vite', 'nextjs', 'mern'].includes(projectType)
  }

  private requiresAPILayer(projectType: string): boolean {
    return ['nextjs', 'react-vite', 'mern'].includes(projectType)
  }

  private requiresTesting(_projectType: string): boolean {
    return true // All projects can have testing
  }
}
