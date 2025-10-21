# Development Guide

## Project Structure

```
ai-agent-init/
├── src/
│   ├── cli.ts                     # CLI entry point
│   ├── index.ts                   # Main exports
│   ├── commands/                  # CLI commands
│   │   ├── init.ts               # Initialize command
│   │   ├── analyze.ts            # Analyze command
│   │   └── docs.ts               # Documentation command
│   ├── analyzers/                 # Code analysis modules
│   │   ├── structure-analyzer.ts # Project structure analysis
│   │   ├── code-analyzer.ts      # Code pattern analysis
│   │   └── framework-detector.ts # Framework detection
│   ├── generators/                # File generators
│   │   ├── instruction-generator.ts      # AI instruction files
│   │   ├── documentation-generator.ts    # Documentation files
│   │   └── template-bootstrapper.ts      # Project templates
│   └── utils/                     # Utility functions
│       └── file-utils.ts         # File system utilities
├── dist/                          # Compiled JavaScript
├── bin/
│   └── cli.js                    # Executable entry point
├── docs/                          # Documentation
├── package.json
├── tsconfig.json
└── README.md
```

## Development Setup

### Prerequisites

- Node.js >= 16.0.0
- npm, yarn, or pnpm

### Installation

```bash
# Clone the repository
git clone https://github.com/ahmadgill7/ai-agent-init.git
cd ai-agent-init

# Install dependencies
npm install

# Build the project
npm run build
```

### Development Workflow

```bash
# Watch mode (auto-rebuild on changes)
npm run dev

# Build
npm run build

# Lint
npm run lint

# Format code
npm run format

# Run tests
npm test

# Test locally
npm link
ai-agent-init init
```

## Architecture

### Command Flow

1. **User runs command** → `bin/cli.js`
2. **CLI parses args** → `src/cli.ts` (Commander.js)
3. **Command executes** → `src/commands/*.ts`
4. **Analysis phase** → `src/analyzers/*.ts`
5. **Generation phase** → `src/generators/*.ts`
6. **File operations** → `src/utils/file-utils.ts`

### Key Components

#### 1. Structure Analyzer (`structure-analyzer.ts`)
- Scans project directory tree
- Identifies folder patterns
- Detects best practice violations
- Generates structure recommendations

#### 2. Code Analyzer (`code-analyzer.ts`)
- Parses source files
- Extracts coding patterns
- Analyzes style (indentation, quotes, etc.)
- Detects naming conventions
- Identifies common patterns (React Hooks, async/await)

#### 3. Framework Detector (`framework-detector.ts`)
- Reads package.json
- Identifies framework and version
- Detects technology stack
- Lists dependencies

#### 4. Instruction Generator (`instruction-generator.ts`)
- Generates AI-specific config files
- Creates context-aware instructions
- Supports multiple AI assistants:
  - GitHub Copilot
  - Cursor AI
  - VS Code AI
  - Universal config

#### 5. Documentation Generator (`documentation-generator.ts`)
- Creates technical requirements
- Generates best practices guide
- Documents architecture
- Creates AI instructions

#### 6. Template Bootstrapper (`template-bootstrapper.ts`)
- Creates project templates
- Supports multiple frameworks
- Generates boilerplate code

## Adding New Features

### Adding a New Framework Template

1. Edit `src/generators/template-bootstrapper.ts`
2. Add template type to the `templates` object
3. Create a bootstrap method (e.g., `bootstrapMyFramework()`)
4. Add template strings for files
5. Test the template

Example:

```typescript
private async bootstrapMyFramework(): Promise<void> {
  await this.createStructure([
    'src/components',
    'src/utils',
  ]);

  await this.createFile('src/index.ts', this.getMyFrameworkTemplate());
}

private getMyFrameworkTemplate(): string {
  return `// Your template code here`;
}
```

### Adding a New AI Assistant Config

1. Edit `src/generators/instruction-generator.ts`
2. Add config type to `generate()` method
3. Create generation method (e.g., `generateMyAI()`)
4. Define the instruction format
5. Update CLI prompts in `src/commands/init.ts`

### Adding a New Analyzer

1. Create new file in `src/analyzers/`
2. Export a class with an `analyze()` method
3. Import and use in `src/commands/init.ts` or `analyze.ts`
4. Update the analysis data structure

## Testing

### Manual Testing

```bash
# Build the project
npm run build

# Link for local testing
npm link

# Test in a sample project
mkdir test-project
cd test-project
ai-agent-init init

# Test specific commands
ai-agent-init analyze
ai-agent-init docs

# Unlink when done
npm unlink -g ai-agent-init
```

### Unit Tests

```bash
# Run all tests
npm test

# Run with coverage
npm run test:coverage

# Watch mode
npm run test:watch
```

## Publishing

### Pre-publish Checklist

- [ ] Update version in `package.json`
- [ ] Update CHANGELOG.md
- [ ] Run all tests
- [ ] Build the project
- [ ] Test locally with `npm link`
- [ ] Update README.md if needed
- [ ] Commit all changes

### Publish to npm

```bash
# Login to npm
npm login

# Publish
npm publish

# Or for scoped packages
npm publish --access public
```

### Version Management

```bash
# Patch version (1.0.0 → 1.0.1)
npm version patch

# Minor version (1.0.0 → 1.1.0)
npm version minor

# Major version (1.0.0 → 2.0.0)
npm version major
```

## Troubleshooting

### Build Errors

**Problem**: TypeScript compilation errors

**Solution**:
```bash
# Clean and rebuild
rm -rf dist
npm run build
```

### Module Not Found

**Problem**: Cannot find module errors

**Solution**:
```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

### CLI Not Working

**Problem**: Command not found after `npm link`

**Solution**:
```bash
# Rebuild and relink
npm run build
npm unlink -g ai-agent-init
npm link
```

## Code Style

### TypeScript Guidelines

- Use explicit types for function parameters and returns
- Prefer interfaces over types for object shapes
- Use async/await over promises
- Keep functions small and focused
- Use meaningful variable names

### File Organization

- One class/module per file
- Group related files in directories
- Use index.ts for clean exports
- Keep files under 300 lines

### Naming Conventions

- Files: `kebab-case.ts`
- Classes: `PascalCase`
- Functions: `camelCase`
- Constants: `UPPER_SNAKE_CASE`
- Interfaces: `PascalCase`

## Performance Considerations

- Use streaming for large file operations
- Implement caching for analysis results
- Limit file scanning depth
- Use glob patterns efficiently
- Avoid parsing all files in large projects

## Security

- Validate all user inputs
- Sanitize file paths
- Don't execute user-provided code
- Check file permissions
- Use safe file operations

## Future Enhancements

### Short Term
- [ ] Add more framework templates
- [ ] Improve code pattern detection
- [ ] Better error handling
- [ ] Progress indicators
- [ ] Configuration file support

### Long Term
- [ ] VS Code extension
- [ ] Web interface
- [ ] Git hook integration
- [ ] Continuous analysis mode
- [ ] AI model fine-tuning
- [ ] Custom template creation
- [ ] Plugin system

## Contributing

We welcome contributions! Please:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests
5. Update documentation
6. Submit a pull request

## Resources

- [Commander.js Docs](https://github.com/tj/commander.js)
- [Inquirer.js Docs](https://github.com/SBoudrias/Inquirer.js)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Node.js Best Practices](https://github.com/goldbergyoni/nodebestpractices)

## Support

- GitHub Issues: Report bugs and request features
- Discussions: Ask questions and share ideas
- Email: Contact maintainers directly

---

Happy coding! 🚀
