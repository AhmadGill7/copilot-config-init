export interface ProjectFeatures {
  // Authentication
  auth?: AuthOption
  authProvider?: AuthProvider

  // Database
  database?: DatabaseOption
  orm?: OrmOption

  // Styling
  styling?: StylingOption
  uiLibrary?: UILibraryOption

  // State Management (React/Next.js)
  stateManagement?: StateManagementOption

  // API Layer
  apiLayer?: APILayerOption

  // Testing
  testing?: TestingOption

  // Deployment
  deployment?: DeploymentOption

  // Additional Features
  additionalFeatures?: AdditionalFeature[]
}

export type AuthOption = 'none' | 'nextauth' | 'clerk' | 'supabase-auth' | 'lucia' | 'better-auth'

export type AuthProvider = 'google' | 'github' | 'credentials' | 'magic-link' | 'all'

export type DatabaseOption = 'none' | 'postgresql' | 'mysql' | 'mongodb' | 'sqlite' | 'supabase' | 'planetscale' | 'turso'

export type OrmOption = 'prisma' | 'drizzle' | 'typeorm' | 'mongoose' | 'kysely'

export type StylingOption = 'tailwind' | 'styled-components' | 'emotion' | 'sass' | 'css-modules'

export type UILibraryOption =
  | 'none'
  | 'shadcn-ui'
  | 'material-ui'
  | 'chakra-ui'
  | 'ant-design'
  | 'mantine'
  | 'radix-ui'

export type StateManagementOption = 'none' | 'zustand' | 'redux-toolkit' | 'jotai' | 'recoil' | 'tanstack-query'

export type APILayerOption = 'none' | 'trpc' | 'graphql' | 'rest' | 'server-actions'

export type TestingOption = 'none' | 'jest' | 'vitest' | 'playwright' | 'cypress' | 'all'

export type DeploymentOption = 'vercel' | 'netlify' | 'railway' | 'fly-io' | 'aws' | 'docker'

export type AdditionalFeature =
  | 'eslint'
  | 'prettier'
  | 'husky'
  | 'commitlint'
  | 'lint-staged'
  | 'sentry'
  | 'analytics'
  | 'i18n'
  | 'pwa'
  | 'docker'
  | 'github-actions'
  | 'storybook'
  | 'env-validation'

export interface FeatureConfig {
  name: string
  packages: string[]
  devPackages?: string[]
  files?: FileTemplate[]
  env?: EnvVariable[]
  scripts?: Record<string, string>
  instructions?: string
}

export interface FileTemplate {
  path: string
  content: string
}

export interface EnvVariable {
  key: string
  value: string
  description: string
  required: boolean
}

// Mapping of features to their configurations
export const FEATURE_CONFIGS: Record<string, FeatureConfig> = {
  // Authentication configurations
  'nextauth': {
    name: 'NextAuth.js',
    packages: ['next-auth@beta'],
    files: [],
    env: [
      {
        key: 'AUTH_SECRET',
        value: 'your-secret-here',
        description: 'Generate with: openssl rand -base64 32',
        required: true,
      },
    ],
    scripts: {},
    instructions: 'Visit https://authjs.dev for configuration details',
  },
  'clerk': {
    name: 'Clerk',
    packages: ['@clerk/nextjs'],
    env: [
      {
        key: 'NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY',
        value: '',
        description: 'Get from clerk.com dashboard',
        required: true,
      },
      {
        key: 'CLERK_SECRET_KEY',
        value: '',
        description: 'Get from clerk.com dashboard',
        required: true,
      },
    ],
    instructions: 'Sign up at clerk.com to get your keys',
  },
  'better-auth': {
    name: 'Better Auth',
    packages: ['better-auth'],
    devPackages: [],
    env: [
      {
        key: 'BETTER_AUTH_SECRET',
        value: 'your-secret-here',
        description: 'Generate a secure random string',
        required: true,
      },
    ],
    instructions: 'Visit https://better-auth.com for setup',
  },

  // Database + ORM combinations
  'prisma-postgresql': {
    name: 'Prisma with PostgreSQL',
    packages: ['@prisma/client'],
    devPackages: ['prisma'],
    env: [
      {
        key: 'DATABASE_URL',
        value: 'postgresql://user:password@localhost:5432/mydb',
        description: 'PostgreSQL connection string',
        required: true,
      },
    ],
    scripts: {
      'db:generate': 'prisma generate',
      'db:push': 'prisma db push',
      'db:migrate': 'prisma migrate dev',
      'db:studio': 'prisma studio',
    },
  },
  'drizzle-postgresql': {
    name: 'Drizzle ORM with PostgreSQL',
    packages: ['drizzle-orm', 'postgres'],
    devPackages: ['drizzle-kit'],
    env: [
      {
        key: 'DATABASE_URL',
        value: 'postgresql://user:password@localhost:5432/mydb',
        description: 'PostgreSQL connection string',
        required: true,
      },
    ],
    scripts: {
      'db:generate': 'drizzle-kit generate',
      'db:push': 'drizzle-kit push',
      'db:studio': 'drizzle-kit studio',
    },
  },
  'prisma-mysql': {
    name: 'Prisma with MySQL',
    packages: ['@prisma/client'],
    devPackages: ['prisma'],
    env: [
      {
        key: 'DATABASE_URL',
        value: 'mysql://user:password@localhost:3306/mydb',
        description: 'MySQL connection string',
        required: true,
      },
    ],
    scripts: {
      'db:generate': 'prisma generate',
      'db:push': 'prisma db push',
      'db:migrate': 'prisma migrate dev',
      'db:studio': 'prisma studio',
    },
  },
  'prisma-mongodb': {
    name: 'Prisma with MongoDB',
    packages: ['@prisma/client'],
    devPackages: ['prisma'],
    env: [
      {
        key: 'DATABASE_URL',
        value: 'mongodb://user:password@localhost:27017/mydb',
        description: 'MongoDB connection string',
        required: true,
      },
    ],
    scripts: {
      'db:generate': 'prisma generate',
      'db:push': 'prisma db push',
    },
  },
  'mongoose': {
    name: 'Mongoose',
    packages: ['mongoose'],
    env: [
      {
        key: 'MONGODB_URI',
        value: 'mongodb://localhost:27017/mydb',
        description: 'MongoDB connection string',
        required: true,
      },
    ],
  },

  // UI Libraries
  'shadcn-ui': {
    name: 'shadcn/ui',
    packages: ['@radix-ui/react-icons', 'class-variance-authority', 'clsx', 'tailwind-merge'],
    devPackages: [],
    instructions: 'Run: npx shadcn@latest init after project setup',
  },
  'material-ui': {
    name: 'Material-UI',
    packages: ['@mui/material', '@emotion/react', '@emotion/styled', '@mui/icons-material'],
  },
  'chakra-ui': {
    name: 'Chakra UI',
    packages: ['@chakra-ui/react', '@emotion/react', '@emotion/styled', 'framer-motion'],
  },
  'mantine': {
    name: 'Mantine',
    packages: ['@mantine/core', '@mantine/hooks', '@mantine/form', '@mantine/notifications'],
  },

  // State Management
  'zustand': {
    name: 'Zustand',
    packages: ['zustand'],
  },
  'redux-toolkit': {
    name: 'Redux Toolkit',
    packages: ['@reduxjs/toolkit', 'react-redux'],
  },
  'tanstack-query': {
    name: 'TanStack Query',
    packages: ['@tanstack/react-query', '@tanstack/react-query-devtools'],
  },

  // API Layer
  'trpc': {
    name: 'tRPC',
    packages: ['@trpc/server', '@trpc/client', '@trpc/react-query', '@trpc/next'],
    devPackages: [],
  },
  'graphql': {
    name: 'GraphQL',
    packages: ['graphql', '@apollo/client', 'graphql-tag'],
    devPackages: ['@graphql-codegen/cli', '@graphql-codegen/typescript'],
  },

  // Testing
  'vitest': {
    name: 'Vitest',
    packages: ['vitest', '@testing-library/react', '@testing-library/user-event', 'jsdom'],
    devPackages: [],
    scripts: {
      test: 'vitest',
      'test:ui': 'vitest --ui',
      'test:coverage': 'vitest --coverage',
    },
  },
  'playwright': {
    name: 'Playwright',
    packages: [],
    devPackages: ['@playwright/test'],
    scripts: {
      'test:e2e': 'playwright test',
      'test:e2e:ui': 'playwright test --ui',
    },
  },
  'cypress': {
    name: 'Cypress',
    packages: [],
    devPackages: ['cypress'],
    scripts: {
      'test:e2e': 'cypress open',
      'test:e2e:headless': 'cypress run',
    },
  },

  // Additional Features
  'sentry': {
    name: 'Sentry',
    packages: ['@sentry/nextjs'],
    env: [
      {
        key: 'SENTRY_DSN',
        value: '',
        description: 'Get from sentry.io',
        required: false,
      },
    ],
  },
  'i18n': {
    name: 'next-intl',
    packages: ['next-intl'],
  },
  'pwa': {
    name: 'PWA',
    packages: ['next-pwa'],
    devPackages: [],
  },
  'env-validation': {
    name: 'Environment Validation',
    packages: ['zod'],
  },
}
