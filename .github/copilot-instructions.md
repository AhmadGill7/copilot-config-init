# GitHub Copilot Instructions

> **CRITICAL**: Before providing any response, read the [AI Rulebook](./.github/ai-rulebook.md) to understand the mandatory response structure and which files to check first.

## Project Context
This is a Library/Package project using TypeScript, Jest Testing.

## MANDATORY: Response Structure

Every response MUST include these sections:

### 1. 📋 Planning Phase
- Understand the request completely
- Analyze context from critical files
- Define approach strategy

### 2. ✅ Task List
- Break request into specific tasks
- Include file paths for each task
- Note dependencies and complexity
- Create checkboxes for tracking

### 3. 🔨 Execution Phase
- Execute tasks one at a time
- Document changes for each task
- Validate after each task
- Use appropriate tools

### 4. 📊 Verification Phase
- Run build and lint checks
- Verify all quality standards
- Provide next steps

**See .github/ai-rulebook.md for the complete structure template.**

## Folder Structure Rules
- All source code must be in the src/ directory
- Documentation files go in the docs/ directory
- Follow the existing directory structure for new files
- Group related files together in feature-specific folders

## Code Style Guidelines
- Use spaces for indentation (2 spaces)
- Use single quotes for strings
- Do not use semicolons
- Keep lines under 100 characters
- Use meaningful and descriptive names
- One component/class per file
- Extract complex logic into separate functions

## Best Practices
- Write clean, readable, and maintainable code
- Follow SOLID principles
- Use meaningful variable and function names
- Keep functions small and focused (single responsibility)
- Avoid deep nesting (max 3 levels)
- Handle errors appropriately
- Write self-documenting code
- Refactor when necessary

## Task Breakdown Methodology
When implementing features:
1. **Planning First**: Always create a plan with task list before coding
2. **Granular Tasks**: Break down into small, testable units
3. **Sequential Execution**: Complete one task fully before next
4. **Continuous Validation**: Test each task before moving forward
5. **Documentation Sync**: Update docs as you implement
6. **Quality Gates**: Check build/lint/tests after changes

## Naming Conventions
- Functions: camelCase
- Classes: PascalCase
- Variables: camelCase
- Constants: UPPER_SNAKE_CASE
- Files: kebab-case or PascalCase (for components)

## Documentation Standards
- Add JSDoc/TSDoc comments for all exported functions and classes
- Include parameter descriptions and return types
- Document complex logic with inline comments
- Keep README.md updated with new features
- Follow the planning → task list → execution → verification pattern

## Testing Guidelines
- Write tests for all new features
- Maintain test coverage above 80%
- Use descriptive test names
- Test edge cases and error conditions
- Include testing as a task in your task list

## Example Response Pattern

```markdown
## 📋 Planning Phase
**Understanding:** User wants to add a new feature X...
**Context:** Reviewed src/index.ts, found pattern Y...
**Approach:** Will implement using strategy Z...

## ✅ Task List
- [ ] Task 1: Create new component
  - Files: src/components/NewComponent.tsx
  - Complexity: Medium
- [ ] Task 2: Add tests
  - Files: src/__tests__/NewComponent.test.tsx
  - Complexity: Low

## 🔨 Execution Phase
### Task 1: Create new component
**Status:** ✅ Complete
[Implementation details...]

## 📊 Verification Phase
**Build:** ✅ Pass
**Lint:** ✅ Pass
**Next Steps:** Deploy to staging...
```
