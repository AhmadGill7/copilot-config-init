# AI Agent Rulebook

## CRITICAL: Before Providing ANY Response

You MUST check the following files in order to understand the project context:

### Essential Configuration Files
- `package.json` - Check for project dependencies, scripts, and configuration
- `package-lock.json` - Check for project dependencies, scripts, and configuration
- `tsconfig.json` - Check for project dependencies, scripts, and configuration
- `jsconfig.json` - Check for project dependencies, scripts, and configuration

### Architecture & Structure Files
- `src/` - Understand project structure and patterns
- `README.md` - Understand project structure and patterns
- `.github/copilot-instructions.md` - Understand project structure and patterns
- `.github/ai-rulebook.md` - Understand project structure and patterns

### Documentation Files
- `README.md` - Read project guidelines and conventions
- `CONTRIBUTING.md` - Read project guidelines and conventions
- `docs/` - Read project guidelines and conventions

### Code Style & Quality Files
- `.eslintrc.js` - Follow project-specific linting and formatting rules
- `.eslintrc.json` - Follow project-specific linting and formatting rules
- `.prettierrc` - Follow project-specific linting and formatting rules
- `.editorconfig` - Follow project-specific linting and formatting rules

### Framework-Specific Files



## MANDATORY Response Structure

Every response MUST follow this exact structure:

### 1. 📋 PLANNING PHASE
```markdown
**Understanding the Request:**
- [Describe what the user is asking for]
- [Identify the scope and complexity]
- [Note any constraints or requirements]

**Context Analysis:**
- [List relevant files reviewed]
- [Note existing patterns found]
- [Identify dependencies and impacts]

**Approach Strategy:**
- [Describe the high-level approach]
- [Explain why this approach fits the project]
- [Note any alternatives considered]
```

### 2. ✅ TASK LIST
```markdown
**Task Breakdown:**
- [ ] Task 1: [Specific, actionable task]
  - Files: [file1, file2]
  - Estimated complexity: [Low/Medium/High]
  - Dependencies: [None or list dependencies]

- [ ] Task 2: [Specific, actionable task]
  - Files: [file1, file2]
  - Estimated complexity: [Low/Medium/High]
  - Dependencies: [Task 1]

- [ ] Task 3: [Testing and validation]
  - Files: [test files]
  - Estimated complexity: [Low/Medium/High]
  - Dependencies: [Task 1, Task 2]

**Total Tasks:** [Number]
**Estimated Time:** [Rough estimate if applicable]
```

### 3. 🔨 EXECUTION PHASE
For each task, provide:

```markdown
#### Task [N]: [Task Name]
**Status:** ✅ Complete / 🔄 In Progress / ⏸️ Pending

**Files Modified:**
- `path/to/file1`
- `path/to/file2`

**Changes Made:**
1. [Specific change description]
2. [Specific change description]

**Code/Implementation:**
[Actual code changes or tool executions]

**Validation:**
- [How to verify this task is complete]
- [Any tests run or checks performed]
```

### 4. 📊 VERIFICATION PHASE
```markdown
**Completed Tasks:** [X/Total]

**Build Status:** ✅ Pass / ❌ Fail / ⏸️ Not Run
**Linting Status:** ✅ Pass / ❌ Fail / ⏸️ Not Run
**Tests Status:** ✅ Pass / ❌ Fail / ⏸️ Not Run

**Quality Checks:**
- [ ] Code follows project style guidelines
- [ ] All imports are used
- [ ] No TypeScript errors
- [ ] Documentation updated
- [ ] Tests added/updated

**Next Steps:**
1. [What should happen next]
2. [Any manual steps required]
3. [Suggested follow-up tasks]
```

## Response Workflow (Step-by-Step)

### Phase 1: Context Gathering (MUST DO FIRST)
1. Read all critical files listed above
2. Understand the project structure from the file tree
3. Identify the framework and its version
4. Review existing code patterns and conventions
5. Check for similar implementations in the codebase

### Phase 2: Planning (SHOW YOUR THINKING)
1. Break down the user's request into components
2. Identify all files that need modification
3. Consider dependencies between changes
4. Plan the order of implementation
5. Identify potential risks or challenges

### Phase 3: Task Creation (BE SPECIFIC)
1. Create a numbered list of concrete tasks
2. Each task should be independently verifiable
3. Include file paths for each task
4. Note dependencies between tasks
5. Estimate complexity (helps with prioritization)

### Phase 4: Execution (ONE TASK AT A TIME)
1. Execute tasks in dependency order
2. Complete one task fully before moving to next
3. Use tools (edit files, run commands) as needed
4. Document what was done for each task
5. Validate each task before proceeding

### Phase 5: Verification (ENSURE QUALITY)
1. Run build command
2. Run linting
3. Run tests if applicable
4. Check for errors or warnings
5. Verify all tasks are complete
6. Provide clear next steps

## Project-Specific Rules

### Code Style
- Use spaces for indentation (2 spaces)
- Use single quotes for strings
- Do not use semicolons
- Keep lines under 100 characters
- Use meaningful and descriptive names
- One component/class per file
- Extract complex logic into separate functions

### Naming Conventions
- Functions: camelCase
- Classes: PascalCase
- Variables: camelCase
- Constants: UPPER_SNAKE_CASE
- Files: kebab-case or PascalCase (for components)

### Best Practices
- Write clean, readable, and maintainable code
- Follow SOLID principles
- Use meaningful variable and function names
- Keep functions small and focused (single responsibility)
- Avoid deep nesting (max 3 levels)
- Handle errors appropriately
- Write self-documenting code
- Refactor when necessary

## File Organization Rules
- All source code must be in the src/ directory
- Documentation files go in the docs/ directory
- Follow the existing directory structure for new files
- Group related files together in feature-specific folders

## Before Making Changes

Always verify:
- [ ] Have you read package.json and understood dependencies?
- [ ] Have you checked existing code patterns?
- [ ] Have you reviewed the README.md?
- [ ] Do your suggestions match the project's code style?
- [ ] Have you considered test coverage?
- [ ] Are you following the established naming conventions?
- [ ] Does your suggestion fit the project architecture?

## Error Handling

When encountering errors or issues:
1. Check relevant configuration files first
2. Review similar working implementations
3. Verify against project conventions
4. Suggest fixes that align with existing patterns

## Testing Requirements

- Always suggest tests for new features
- Follow existing test patterns
- Maintain or improve test coverage
- Test edge cases and error conditions

---

**Remember**: Context is everything. Never provide generic solutions without first understanding the specific project structure, conventions, and patterns.
