# Contributing to AI Agent Init

Thank you for your interest in contributing! This document provides guidelines and information for contributors.

## Code of Conduct

Be respectful, inclusive, and constructive. We aim to foster a welcoming community.

## How to Contribute

### Reporting Bugs

1. Check if the bug has already been reported in [Issues](https://github.com/yourusername/ai-agent-init/issues)
2. Create a new issue with:
   - Clear title and description
   - Steps to reproduce
   - Expected vs actual behavior
   - Environment details (Node version, OS, etc.)
   - Code samples or screenshots if applicable

### Suggesting Features

1. Check existing feature requests
2. Create a new issue with:
   - Clear use case and problem statement
   - Proposed solution
   - Alternative approaches considered
   - Potential impact

### Pull Requests

1. **Fork the repository**

2. **Create a feature branch**
   ```bash
   git checkout -b feature/amazing-feature
   ```

3. **Make your changes**
   - Follow the code style guidelines
   - Add tests for new features
   - Update documentation
   - Keep commits focused and atomic

4. **Test your changes**
   ```bash
   npm run build
   npm test
   npm run lint
   ```

5. **Commit with conventional commits**
   ```bash
   git commit -m "feat: add amazing feature"
   ```

6. **Push to your fork**
   ```bash
   git push origin feature/amazing-feature
   ```

7. **Open a Pull Request**
   - Describe what changed and why
   - Link related issues
   - Add screenshots for UI changes

## Development Setup

```bash
# Clone your fork
git clone https://github.com/yourusername/ai-agent-init.git
cd ai-agent-init

# Install dependencies
npm install

# Build the project
npm run build

# Run tests
npm test

# Test locally
npm link
```

## Code Style

### TypeScript
- Use explicit types
- Prefer interfaces for object shapes
- Use async/await over promises
- Keep functions small (< 20 lines ideal)

### Formatting
- Run `npm run format` before committing
- 2 spaces for indentation
- Single quotes for strings
- Semicolons required
- Max line length: 100 characters

### Naming
- Files: `kebab-case.ts`
- Classes: `PascalCase`
- Functions/Variables: `camelCase`
- Constants: `UPPER_SNAKE_CASE`

## Commit Messages

Follow [Conventional Commits](https://www.conventionalcommits.org/):

```
<type>(<scope>): <subject>

[optional body]

[optional footer]
```

**Types:**
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation only
- `style`: Code style (formatting, no logic change)
- `refactor`: Code refactoring
- `test`: Adding or updating tests
- `chore`: Maintenance tasks

**Examples:**
```bash
feat(analyzer): add Python project detection
fix(cli): handle missing package.json gracefully
docs(readme): update installation instructions
refactor(utils): simplify file reading logic
test(analyzer): add structure analyzer tests
```

## Testing

### Running Tests
```bash
# All tests
npm test

# With coverage
npm run test:coverage

# Watch mode
npm run test:watch

# Specific test
npm test -- structure-analyzer.test.ts
```

### Writing Tests
- Place tests next to source files (`.test.ts`)
- Use descriptive test names
- Test edge cases and errors
- Aim for >80% coverage

Example:
```typescript
describe('StructureAnalyzer', () => {
  it('should detect src directory', async () => {
    const analyzer = new StructureAnalyzer('/path/to/project');
    const result = await analyzer.analyze();
    expect(result.patterns.hasSourceDir).toBe(true);
  });
});
```

## Documentation

### Code Documentation
- Add JSDoc comments for public APIs
- Document complex logic
- Include examples for non-obvious code

### README Updates
- Update README.md for user-facing changes
- Add examples for new features
- Keep installation instructions current

## Project Areas

### Good First Issues
Look for issues labeled `good first issue`:
- Documentation improvements
- Test additions
- Bug fixes
- Code cleanup

### Priority Areas
- Additional framework templates
- Better error messages
- Performance optimizations
- Test coverage improvements

## Questions?

- Open a Discussion on GitHub
- Comment on related issues
- Contact maintainers

## License

By contributing, you agree that your contributions will be licensed under the MIT License.

---

Thank you for contributing! 🎉
