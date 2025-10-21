import { FileUtils } from '../utils/file-utils';

interface AnalysisData {
  framework?: {
    name?: string;
    version?: string;
    type?: string;
    detectedFeatures?: string[];
    dependencies?: Record<string, string>;
    devDependencies?: Record<string, string>;
  };
  structure?: {
    patterns?: {
      hasSourceDir?: boolean;
      hasTestDir?: boolean;
      hasDocsDir?: boolean;
      hasPublicDir?: boolean;
    };
    recommendations?: string[];
  };
  code?: {
    styleGuide?: {
      indentation?: string;
      indentSize?: number;
      quotes?: string;
      semicolons?: boolean;
    };
    patterns?: Array<{ description?: string }>;
    recommendations?: string[];
  };
}

export class DocumentationGenerator {
  private fileUtils: FileUtils;

  constructor(private projectPath: string) {
    this.fileUtils = new FileUtils(projectPath);
  }

  async generateAll(force?: boolean): Promise<void> {
    await this.fileUtils.ensureDir('docs');

    const analysis = (await this.fileUtils.loadAnalysis()) as AnalysisData | null;

    await this.generateTechnicalRequirements(analysis, force);
    await this.generateBestPractices(analysis, force);
    await this.generateArchitecture(analysis, force);
    await this.generateAIInstructions(analysis, force);
  }

  private async generateTechnicalRequirements(analysis: AnalysisData | null, force?: boolean): Promise<void> {
    const filePath = 'docs/technical-requirements.md';

    if (!force && (await this.fileUtils.fileExists(filePath))) {
      return;
    }

    const content = `# Technical Requirements

## Project Overview

**Framework**: ${analysis?.framework?.name || 'N/A'}  
**Version**: ${analysis?.framework?.version || 'N/A'}  
**Type**: ${analysis?.framework?.type || 'N/A'}

## Technologies

${this.getTechnologiesList(analysis)}

## Project Structure

\`\`\`
${this.getProjectTree()}
\`\`\`

## Dependencies

### Production Dependencies
${this.getDependenciesList(analysis?.framework?.dependencies)}

### Development Dependencies
${this.getDependenciesList(analysis?.framework?.devDependencies)}


## System Requirements

- Node.js: >= 16.0.0
- Package Manager: npm, yarn, or pnpm
${this.getAdditionalRequirements(analysis)}

## Setup Instructions

1. Clone the repository
2. Install dependencies: \`npm install\`
3. Configure environment variables (see \`.env.example\`)
4. Run development server: \`npm run dev\`

## Build and Deployment

\`\`\`bash
# Build for production
npm run build

# Start production server
npm start
\`\`\`

## Testing

\`\`\`bash
# Run tests
npm test

# Run tests with coverage
npm run test:coverage
\`\`\`

## Environment Variables

Document required environment variables here.

## API Documentation

Document API endpoints, if applicable.

## Performance Requirements

- Page load time: < 2 seconds
- API response time: < 200ms
- Test coverage: > 80%

---
*Last updated: ${new Date().toISOString()}*
`;

    await this.fileUtils.writeFile(filePath, content);
  }

  private async generateBestPractices(analysis: AnalysisData | null, force?: boolean): Promise<void> {
    const filePath = 'docs/best-practices.md';

    if (!force && (await this.fileUtils.fileExists(filePath))) {
      return;
    }

    const content = `# Best Practices

## Code Style

${this.getCodeStyleSection(analysis)}

## Project Structure

${this.getStructureSection(analysis)}

## Naming Conventions

- **Files**: \`kebab-case.ts\` or \`PascalCase.tsx\` (for components)
- **Functions**: \`camelCase\`
- **Classes**: \`PascalCase\`
- **Constants**: \`UPPER_SNAKE_CASE\`
- **Interfaces**: \`PascalCase\` (prefix with \`I\` optional)
- **Types**: \`PascalCase\`

## Git Workflow

### Commit Messages
Follow the Conventional Commits specification:

\`\`\`
<type>(<scope>): <subject>

[optional body]

[optional footer]
\`\`\`

**Types**:
- \`feat\`: New feature
- \`fix\`: Bug fix
- \`docs\`: Documentation changes
- \`style\`: Code style changes (formatting)
- \`refactor\`: Code refactoring
- \`test\`: Adding or updating tests
- \`chore\`: Maintenance tasks

**Example**:
\`\`\`
feat(auth): add login functionality

Implemented JWT-based authentication with refresh tokens
\`\`\`

### Branch Naming
- \`feature/description\` - For new features
- \`fix/description\` - For bug fixes
- \`refactor/description\` - For refactoring
- \`docs/description\` - For documentation

## Code Review Guidelines

1. **Before Submitting**:
   - Ensure all tests pass
   - Run linter and fix issues
   - Update documentation
   - Self-review your changes

2. **Review Checklist**:
   - [ ] Code follows project style guidelines
   - [ ] No unnecessary code or comments
   - [ ] Proper error handling
   - [ ] Tests are included and passing
   - [ ] Documentation is updated
   - [ ] No security vulnerabilities

## Testing Best Practices

- Write tests for all new features
- Test edge cases and error conditions
- Use descriptive test names
- Keep tests independent and isolated
- Aim for > 80% code coverage

## Security

- Never commit sensitive data (API keys, passwords)
- Use environment variables for configuration
- Validate and sanitize user input
- Keep dependencies updated
- Follow OWASP security guidelines

## Performance

- Optimize bundle size
- Lazy load components and routes
- Use caching strategies
- Minimize API calls
- Optimize images and assets

## Documentation

- Document all public APIs
- Include code examples
- Keep README.md up to date
- Document complex logic
- Use JSDoc/TSDoc comments

---
*Last updated: ${new Date().toISOString()}*
`;

    await this.fileUtils.writeFile(filePath, content);
  }

  private async generateArchitecture(analysis: AnalysisData | null, force?: boolean): Promise<void> {
    const filePath = 'docs/architecture.md';

    if (!force && (await this.fileUtils.fileExists(filePath))) {
      return;
    }

    const content = `# Architecture

## Overview

${this.getArchitectureOverview(analysis)}

## Project Structure

\`\`\`
${this.getProjectTree()}
\`\`\`

## Component Architecture

${this.getComponentArchitecture(analysis)}

## Data Flow

${this.getDataFlow(analysis)}

## State Management

${this.getStateManagement(analysis)}

## API Design

### REST API Principles
- Use proper HTTP methods (GET, POST, PUT, DELETE)
- Use meaningful endpoint names
- Return appropriate status codes
- Version your API (\`/api/v1/...\`)

## Error Handling

- Use try-catch blocks for async operations
- Return meaningful error messages
- Log errors appropriately
- Don't expose sensitive information in errors

## Security Considerations

- Authentication and authorization
- Input validation
- XSS protection
- CSRF protection
- Rate limiting

## Performance Optimization

- Code splitting
- Lazy loading
- Caching strategies
- Database query optimization
- CDN for static assets

## Scalability

- Horizontal scaling considerations
- Database indexing
- Caching layers (Redis, etc.)
- Load balancing
- Microservices potential

---
*Last updated: ${new Date().toISOString()}*
`;

    await this.fileUtils.writeFile(filePath, content);
  }

  private async generateAIInstructions(analysis: AnalysisData | null, force?: boolean): Promise<void> {
    const filePath = 'docs/ai-instructions.md';

    if (!force && (await this.fileUtils.fileExists(filePath))) {
      return;
    }

    const content = `# AI Assistant Instructions

## Purpose
This document provides instructions for AI coding assistants to help maintain code quality and consistency.

## Project Context
${analysis?.framework?.name ? `This is a ${analysis.framework.name} project.` : 'Software development project.'}

## Workflow Rules

### Task Breakdown
1. **Always break down complex tasks** into smaller subtasks
2. **Create a plan** before implementing
3. **Implement incrementally** - one feature at a time
4. **Test after each step** to ensure everything works
5. **Document as you go** - don't wait until the end

### Implementation Process
1. Understand the requirement fully
2. Identify affected files and components
3. Break down into subtasks (3-5 subtasks max)
4. Implement first subtask
5. Test the implementation
6. Commit if working
7. Move to next subtask
8. Repeat until complete

## Code Quality Standards

### Before Writing Code
- Review existing patterns in the codebase
- Check for similar implementations
- Plan the structure and interfaces

### While Writing Code
- Follow existing code style
- Use meaningful names
- Keep functions small (< 20 lines ideal)
- Add comments for complex logic
- Handle errors properly

### After Writing Code
- Review for potential bugs
- Check for code duplication
- Ensure tests are passing
- Update documentation
- Run linter

## File Organization

${this.getFileOrganizationRules()}

## Coding Patterns

${this.getCodingPatterns(analysis)}

## Common Mistakes to Avoid

1. Don't create files in wrong directories
2. Don't mix different concerns in one file
3. Don't skip error handling
4. Don't forget to update tests
5. Don't leave console.log statements
6. Don't use magic numbers or strings
7. Don't create overly complex functions
8. Don't ignore linter warnings

## When Stuck

1. Review similar code in the project
2. Check the documentation
3. Break the problem into smaller pieces
4. Ask clarifying questions
5. Propose multiple solutions if unsure

## Quality Checklist

Before marking a task complete:
- [ ] Code follows project structure
- [ ] Style guidelines are followed
- [ ] Tests are written and passing
- [ ] Documentation is updated
- [ ] No linter errors
- [ ] Error handling is proper
- [ ] Edge cases are handled
- [ ] Code is DRY (no duplication)

---
*Generated by AI Agent Init*
`;

    await this.fileUtils.writeFile(filePath, content);
  }

  private getTechnologiesList(analysis: AnalysisData | null): string {
    if (!analysis?.framework?.detectedFeatures) {
      return '- N/A';
    }

    return analysis.framework.detectedFeatures.map((tech: string) => `- ${tech}`).join('\n');
  }

  private getDependenciesList(deps: Record<string, string> = {}): string {
    if (Object.keys(deps).length === 0) {
      return '- None';
    }

    return Object.entries(deps)
      .slice(0, 10)
      .map(([name, version]) => `- \`${name}\`: ${version}`)
      .join('\n');
  }

  private getProjectTree(): string {
    // Simplified project tree
    return `.
├── src/
│   ├── components/
│   ├── utils/
│   └── index.ts
├── tests/
├── docs/
├── package.json
└── README.md`;
  }

  private getAdditionalRequirements(analysis: AnalysisData | null): string {
    const reqs: string[] = [];

    if (analysis?.framework?.name?.includes('Python')) {
      reqs.push('- Python: >= 3.8');
    }

    if (analysis?.framework?.name?.includes('Java')) {
      reqs.push('- Java: >= 11');
    }

    return reqs.length > 0 ? reqs.join('\n') : '';
  }

  private getCodeStyleSection(analysis: AnalysisData | null): string {
    const style = analysis?.code?.styleGuide;

    if (!style) {
      return '- Follow consistent code style\n- Use linter and formatter';
    }

    return `- **Indentation**: ${style.indentation} (${style.indentSize} ${style.indentation})
- **Quotes**: Use ${style.quotes} quotes
- **Semicolons**: ${style.semicolons ? 'Required' : 'Not required'}
- **Line Length**: Maximum 100 characters
- **File Size**: Keep files under 300 lines`;
  }

  private getStructureSection(analysis: AnalysisData | null): string {
    const patterns = analysis?.structure?.patterns;

    const rules: string[] = [];

    if (patterns?.hasSourceDir) {
      rules.push('- Keep all source code in `src/` directory');
    }

    if (patterns?.hasTestDir) {
      rules.push('- Keep tests in `tests/` or `__tests__/` directory');
    }

    rules.push('- One component/module per file');
    rules.push('- Group related files in feature folders');
    rules.push('- Keep files focused and under 300 lines');

    return rules.join('\n');
  }

  private getArchitectureOverview(analysis: AnalysisData | null): string {
    const framework = analysis?.framework?.name || 'Unknown';

    const overviews: Record<string, string> = {
      'Next.js': 'This project follows the Next.js App Router architecture with React Server Components.',
      'React': 'This project uses React for building a component-based user interface.',
      'Express': 'This project follows the Express.js MVC architecture for the backend API.',
      'Hardhat': 'This project uses Hardhat for Ethereum smart contract development and testing.',
    };

    for (const [key, value] of Object.entries(overviews)) {
      if (framework.includes(key)) {
        return value;
      }
    }

    return 'This project follows industry-standard architecture patterns.';
  }

  private getComponentArchitecture(analysis: AnalysisData | null): string {
    if (analysis?.framework?.name?.includes('React') || analysis?.framework?.name?.includes('Next')) {
      return `Components are organized by feature and follow these principles:
- **Atomic Design**: Components, containers, pages
- **Single Responsibility**: Each component has one purpose
- **Composition**: Build complex UIs from simple components
- **Props Interface**: All components have typed props`;
    }

    return 'Follow modular architecture with clear separation of concerns.';
  }

  private getDataFlow(analysis: AnalysisData | null): string {
    if (analysis?.framework?.name?.includes('React')) {
      return `1. User interaction triggers event
2. Event handler updates state
3. State change triggers re-render
4. UI updates to reflect new state`;
    }

    return 'Follow unidirectional data flow principles.';
  }

  private getStateManagement(analysis: AnalysisData | null): string {
    const features = analysis?.framework?.detectedFeatures || [];

    if (features.includes('Redux')) {
      return 'Uses Redux for global state management.';
    }

    if (features.includes('React Query')) {
      return 'Uses React Query for server state management.';
    }

    if (analysis?.framework?.name?.includes('React')) {
      return 'Uses React hooks (useState, useContext) for state management.';
    }

    return 'N/A';
  }

  private getFileOrganizationRules(): string {
    return `- Follow the established directory structure
- Place new files in appropriate directories
- Keep related files together
- Use index files for clean exports`;
  }

  private getCodingPatterns(analysis: AnalysisData | null): string {
    const patterns = analysis?.code?.patterns || [];

    if (patterns.length === 0) {
      return '- Follow existing code patterns in the project';
    }

    return patterns
      .slice(0, 5)
      .map((p) => `- ${p.description}`)
      .join('\n');
  }
}
