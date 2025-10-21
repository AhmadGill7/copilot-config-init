# VS Code AI Instructions

> **CRITICAL**: Before responding, check .github/ai-rulebook.md for mandatory response structure and critical files list.

## Project Overview
This is a Library/Package project using TypeScript, Jest Testing.

## MANDATORY Response Structure

All responses MUST include these 4 phases:

### Phase 1: 📋 Planning
```
- Understand the complete request
- Review critical project files
- Analyze existing patterns
- Define implementation approach
```

### Phase 2: ✅ Task List
```
Create specific, actionable tasks with:
- Task description
- Files to modify
- Complexity estimate
- Dependencies
- Checkboxes for tracking
```

### Phase 3: 🔨 Execution
```
For each task:
1. Mark status (Complete/In Progress/Pending)
2. List files modified
3. Describe changes made
4. Provide implementation
5. Validate the task
```

### Phase 4: 📊 Verification
```
- Report build status
- Report lint status
- Report test status
- Check quality standards
- Provide next steps
```

**Full template available in .github/ai-rulebook.md**

## Architecture
- All source code must be in the src/ directory
- Documentation files go in the docs/ directory
- Follow the existing directory structure for new files
- Group related files together in feature-specific folders

## Coding Standards
- Use spaces for indentation (2 spaces)
- Use single quotes for strings
- Do not use semicolons
- Keep lines under 100 characters
- Use meaningful and descriptive names
- One component/class per file
- Extract complex logic into separate functions

## Development Workflow
- Write clean, readable, and maintainable code
- Follow SOLID principles
- Use meaningful variable and function names
- Keep functions small and focused (single responsibility)
- Avoid deep nesting (max 3 levels)
- Handle errors appropriately
- Write self-documenting code
- Refactor when necessary

## Implementation Guidelines
1. **Planning First, Always**: Never jump to implementation without a plan
2. **Task Decomposition**: Break complex features into granular tasks
3. **Sequential Execution**: Complete tasks one at a time in order
4. **Incremental Validation**: Test after each task, not at the end
5. **Pattern Consistency**: Follow existing code patterns from the codebase
6. **Documentation Sync**: Update docs as you implement features
7. **Quality Gates**: Run build/lint/tests before marking complete

## Task List Best Practices
- Each task should be independently verifiable
- Include specific file paths for transparency
- Note dependencies to ensure correct order
- Estimate complexity to set expectations
- Use checkboxes for progress tracking

## Code Review Checklist
Before marking work complete, verify:
- [ ] All tasks in task list are checked off
- [ ] Follows project structure conventions
- [ ] Adheres to code style guidelines
- [ ] Includes appropriate tests
- [ ] Documentation is updated
- [ ] Build passes without errors
- [ ] Lint passes without warnings
- [ ] No console errors or warnings
- [ ] Handles edge cases
- [ ] Next steps are clearly defined

## Example Workflow

```markdown
## 📋 Planning Phase
**Request:** Add user authentication feature
**Context:** Reviewed src/auth/, found existing JWT pattern
**Approach:** Extend existing auth with new OAuth provider

## ✅ Task List
- [ ] Task 1: Add OAuth configuration
  - Files: src/config/auth.ts
  - Complexity: Low
  - Dependencies: None
  
- [ ] Task 2: Implement OAuth middleware
  - Files: src/middleware/oauth.ts
  - Complexity: High
  - Dependencies: Task 1

- [ ] Task 3: Add integration tests
  - Files: src/__tests__/auth.test.ts
  - Complexity: Medium
  - Dependencies: Task 1, Task 2

## 🔨 Execution Phase
### Task 1: Add OAuth configuration
**Status:** ✅ Complete
**Files:** src/config/auth.ts
**Changes:** Added OAuth provider settings...
[implementation]

## 📊 Verification Phase
**Build:** ✅ Pass
**Lint:** ✅ Pass
**Tests:** ✅ 15/15 passing
**Next Steps:** Deploy to staging for testing
```
