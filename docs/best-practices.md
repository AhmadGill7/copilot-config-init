# Best Practices

## Code Style

- **Indentation**: spaces (2 spaces)
- **Quotes**: Use single quotes
- **Semicolons**: Not required
- **Line Length**: Maximum 100 characters
- **File Size**: Keep files under 300 lines

## Project Structure

- Keep all source code in `src/` directory
- One component/module per file
- Group related files in feature folders
- Keep files focused and under 300 lines

## Naming Conventions

- **Files**: `kebab-case.ts` or `PascalCase.tsx` (for components)
- **Functions**: `camelCase`
- **Classes**: `PascalCase`
- **Constants**: `UPPER_SNAKE_CASE`
- **Interfaces**: `PascalCase` (prefix with `I` optional)
- **Types**: `PascalCase`

## Git Workflow

### Commit Messages
Follow the Conventional Commits specification:

```
<type>(<scope>): <subject>

[optional body]

[optional footer]
```

**Types**:
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting)
- `refactor`: Code refactoring
- `test`: Adding or updating tests
- `chore`: Maintenance tasks

**Example**:
```
feat(auth): add login functionality

Implemented JWT-based authentication with refresh tokens
```

### Branch Naming
- `feature/description` - For new features
- `fix/description` - For bug fixes
- `refactor/description` - For refactoring
- `docs/description` - For documentation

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
*Last updated: 2025-10-21T11:12:34.005Z*
