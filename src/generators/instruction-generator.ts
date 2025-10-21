import { FileUtils } from '../utils/file-utils';

interface AnalysisData {
  framework?: {
    name?: string;
    version?: string;
    type?: string;
    detectedFeatures?: string[];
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
    namingConventions?: {
      functions?: string;
      classes?: string;
      variables?: string;
    };
    languages?: string[];
    recommendations?: string[];
  };
}

export class InstructionGenerator {
  private fileUtils: FileUtils;

  constructor(private projectPath: string) {
    this.fileUtils = new FileUtils(projectPath);
  }

  async generate(type: string): Promise<void> {
    const analysis = await this.fileUtils.loadAnalysis() as AnalysisData | null;

    // Always generate the AI rulebook
    await this.generateAIRulebook(analysis);

    switch (type) {
      case 'github-copilot':
        await this.generateGitHubCopilot(analysis);
        break;
      case 'cursor':
        await this.generateCursor(analysis);
        break;
      case 'vscode':
        await this.generateVSCode(analysis);
        break;
      case 'universal':
        await this.generateUniversal(analysis);
        break;
    }
  }

  private async generateAIRulebook(analysis: AnalysisData | null): Promise<void> {
    const criticalFiles = this.getCriticalFilesToCheck(analysis);
    
    const content = `# AI Agent Rulebook

## CRITICAL: Before Providing ANY Response

You MUST check the following files in order to understand the project context:

### Essential Configuration Files
${criticalFiles.essential.map((file) => `- \`${file}\` - Check for project dependencies, scripts, and configuration`).join('\n')}

### Architecture & Structure Files
${criticalFiles.architecture.map((file) => `- \`${file}\` - Understand project structure and patterns`).join('\n')}

### Documentation Files
${criticalFiles.documentation.map((file) => `- \`${file}\` - Read project guidelines and conventions`).join('\n')}

### Code Style & Quality Files
${criticalFiles.codeQuality.map((file) => `- \`${file}\` - Follow project-specific linting and formatting rules`).join('\n')}

${analysis?.framework?.name ? `### Framework-Specific Files\n${criticalFiles.frameworkSpecific.map((file) => `- \`${file}\` - Understand framework configuration`).join('\n')}\n` : ''}

## MANDATORY Response Structure

Every response MUST follow this exact structure:

### 1. 📋 PLANNING PHASE
\`\`\`markdown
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
\`\`\`

### 2. ✅ TASK LIST
\`\`\`markdown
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
\`\`\`

### 3. 🔨 EXECUTION PHASE
For each task, provide:

\`\`\`markdown
#### Task [N]: [Task Name]
**Status:** ✅ Complete / 🔄 In Progress / ⏸️ Pending

**Files Modified:**
- \`path/to/file1\`
- \`path/to/file2\`

**Changes Made:**
1. [Specific change description]
2. [Specific change description]

**Code/Implementation:**
[Actual code changes or tool executions]

**Validation:**
- [How to verify this task is complete]
- [Any tests run or checks performed]
\`\`\`

### 4. 📊 VERIFICATION PHASE
\`\`\`markdown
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
\`\`\`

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
${this.getCodeStyleGuidelines(analysis)}

### Naming Conventions
${this.getNamingConventions(analysis)}

### Best Practices
${this.getBestPractices(analysis)}

## File Organization Rules
${this.getFolderStructureRules(analysis)}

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
`;

    await this.fileUtils.ensureDir('.github');
    await this.fileUtils.writeFile('.github/ai-rulebook.md', content);
  }

  private getCriticalFilesToCheck(analysis: AnalysisData | null): {
    essential: string[];
    architecture: string[];
    documentation: string[];
    codeQuality: string[];
    frameworkSpecific: string[];
  } {
    const files = {
      essential: [
        'package.json',
        'package-lock.json',
        'tsconfig.json',
        'jsconfig.json',
      ],
      architecture: [
        'src/',
        'README.md',
        '.github/copilot-instructions.md',
        '.github/ai-rulebook.md',
      ],
      documentation: [
        'README.md',
        'CONTRIBUTING.md',
        'docs/',
      ],
      codeQuality: [
        '.eslintrc.js',
        '.eslintrc.json',
        '.prettierrc',
        '.editorconfig',
      ],
      frameworkSpecific: [] as string[],
    };

    // Add framework-specific files based on detected framework
    if (analysis?.framework?.name) {
      const frameworkName = analysis.framework.name.toLowerCase();

      if (frameworkName.includes('react')) {
        files.frameworkSpecific.push('src/App.tsx', 'src/App.jsx', 'vite.config.ts', 'craco.config.js');
      }

      if (frameworkName.includes('next')) {
        files.frameworkSpecific.push('next.config.js', 'next.config.mjs', 'app/', 'pages/');
      }

      if (frameworkName.includes('express')) {
        files.frameworkSpecific.push('src/server.ts', 'src/app.ts', 'src/index.ts');
      }

      if (frameworkName.includes('hardhat')) {
        files.frameworkSpecific.push('hardhat.config.js', 'contracts/', 'scripts/');
      }
    }

    return files;
  }

  private async generateGitHubCopilot(analysis: AnalysisData | null): Promise<void> {
    const content = `# GitHub Copilot Instructions

> **CRITICAL**: Before providing any response, read the [AI Rulebook](./.github/ai-rulebook.md) to understand the mandatory response structure and which files to check first.

## Project Context
${this.getProjectContext(analysis)}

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
${this.getFolderStructureRules(analysis)}

## Code Style Guidelines
${this.getCodeStyleGuidelines(analysis)}

## Best Practices
${this.getBestPractices(analysis)}

## Task Breakdown Methodology
When implementing features:
1. **Planning First**: Always create a plan with task list before coding
2. **Granular Tasks**: Break down into small, testable units
3. **Sequential Execution**: Complete one task fully before next
4. **Continuous Validation**: Test each task before moving forward
5. **Documentation Sync**: Update docs as you implement
6. **Quality Gates**: Check build/lint/tests after changes

## Naming Conventions
${this.getNamingConventions(analysis)}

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

\`\`\`markdown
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
\`\`\`
`;

    await this.fileUtils.ensureDir('.github');
    await this.fileUtils.writeFile('.github/copilot-instructions.md', content);
  }

  private async generateCursor(analysis: AnalysisData | null): Promise<void> {
    const content = `# Cursor AI Rules

> **CRITICAL**: Read .github/ai-rulebook.md before responding to ANY request. Follow the mandatory response structure.

## Context
${this.getProjectContext(analysis)}

## REQUIRED Response Format

EVERY response must follow this structure:

1. **📋 Planning Phase**
   - Understand request
   - Analyze context
   - Define approach

2. **✅ Task List**
   - Numbered, specific tasks
   - Include file paths
   - Note dependencies
   - Mark complexity

3. **🔨 Execution Phase**
   - Execute one task at a time
   - Document each change
   - Validate continuously

4. **📊 Verification Phase**
   - Run build/lint/tests
   - Check quality
   - Provide next steps

See .github/ai-rulebook.md for detailed template.

## Structure
${this.getFolderStructureRules(analysis)}

## Style
${this.getCodeStyleGuidelines(analysis)}

## Practices
${this.getBestPractices(analysis)}

## Workflow Requirements
- ✅ Create detailed task list before coding
- ✅ Execute tasks sequentially, not parallel
- ✅ Validate after each task completion
- ✅ Document all changes made
- ✅ Run quality checks before finishing
- ✅ Provide clear next steps

## Naming
${this.getNamingConventions(analysis)}

## Quality Gates
Before marking any response complete:
- [ ] All tasks in task list completed
- [ ] Build passes without errors
- [ ] Linting passes without warnings
- [ ] Tests pass (if applicable)
- [ ] Documentation updated
- [ ] Next steps clearly defined
`;

    await this.fileUtils.writeFile('.cursorrules', content);
  }

  private async generateVSCode(analysis: AnalysisData | null): Promise<void> {
    const content = `# VS Code AI Instructions

> **CRITICAL**: Before responding, check .github/ai-rulebook.md for mandatory response structure and critical files list.

## Project Overview
${this.getProjectContext(analysis)}

## MANDATORY Response Structure

All responses MUST include these 4 phases:

### Phase 1: 📋 Planning
\`\`\`
- Understand the complete request
- Review critical project files
- Analyze existing patterns
- Define implementation approach
\`\`\`

### Phase 2: ✅ Task List
\`\`\`
Create specific, actionable tasks with:
- Task description
- Files to modify
- Complexity estimate
- Dependencies
- Checkboxes for tracking
\`\`\`

### Phase 3: 🔨 Execution
\`\`\`
For each task:
1. Mark status (Complete/In Progress/Pending)
2. List files modified
3. Describe changes made
4. Provide implementation
5. Validate the task
\`\`\`

### Phase 4: 📊 Verification
\`\`\`
- Report build status
- Report lint status
- Report test status
- Check quality standards
- Provide next steps
\`\`\`

**Full template available in .github/ai-rulebook.md**

## Architecture
${this.getFolderStructureRules(analysis)}

## Coding Standards
${this.getCodeStyleGuidelines(analysis)}

## Development Workflow
${this.getBestPractices(analysis)}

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

\`\`\`markdown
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
\`\`\`
`;

    await this.fileUtils.ensureDir('.vscode');
    await this.fileUtils.writeFile('.vscode/ai-instructions.md', content);
  }

  private async generateUniversal(analysis: AnalysisData | null): Promise<void> {
    const config = {
      project: {
        name: analysis?.framework?.name || 'Unknown',
        type: analysis?.framework?.type || 'unknown',
        version: analysis?.framework?.version,
        languages: analysis?.code?.languages || [],
      },
      structure: {
        rules: this.getFolderStructureRulesArray(analysis),
        patterns: analysis?.structure?.patterns || {},
      },
      codeStyle: {
        indentation: analysis?.code?.styleGuide?.indentation || 'spaces',
        indentSize: analysis?.code?.styleGuide?.indentSize || 2,
        quotes: analysis?.code?.styleGuide?.quotes || 'single',
        semicolons: analysis?.code?.styleGuide?.semicolons ?? true,
      },
      naming: analysis?.code?.namingConventions || {
        functions: 'camelCase',
        classes: 'PascalCase',
        variables: 'camelCase',
      },
      workflow: {
        taskBreakdown: true,
        incrementalDevelopment: true,
        testDrivenDevelopment: true,
        documentationFirst: false,
      },
      recommendations: [
        ...(analysis?.structure?.recommendations || []),
        ...(analysis?.code?.recommendations || []),
      ],
    };

    await this.fileUtils.writeFile('.aiconfig.json', JSON.stringify(config, null, 2));
  }

  private getProjectContext(analysis: AnalysisData | null): string {
    if (!analysis || !analysis.framework) {
      return 'This is a software development project. Follow best practices and maintain code quality.';
    }

    const { framework } = analysis;
    let context = `This is a ${framework.name} project`;

    if (framework.version) {
      context += ` (version ${framework.version})`;
    }

    if (framework.detectedFeatures && framework.detectedFeatures.length > 0) {
      context += ` using ${framework.detectedFeatures.join(', ')}`;
    }

    context += '.';

    return context;
  }

  private getFolderStructureRules(analysis: AnalysisData | null): string {
    const rules = this.getFolderStructureRulesArray(analysis);
    return rules.map((rule) => `- ${rule}`).join('\n');
  }

  private getFolderStructureRulesArray(analysis: AnalysisData | null): string[] {
    const rules: string[] = [];

    if (!analysis || !analysis.structure) {
      return [
        'Organize code in a src/ directory',
        'Keep tests separate from source code',
        'Use dedicated directories for different concerns',
      ];
    }

    const { patterns } = analysis.structure;

    if (patterns?.hasSourceDir) {
      rules.push('All source code must be in the src/ directory');
    }

    if (patterns?.hasTestDir) {
      rules.push('All tests must be in the tests/ or __tests__/ directory');
    }

    if (patterns?.hasDocsDir) {
      rules.push('Documentation files go in the docs/ directory');
    }

    if (patterns?.hasPublicDir) {
      rules.push('Static assets go in the public/ directory');
    }

    rules.push('Follow the existing directory structure for new files');
    rules.push('Group related files together in feature-specific folders');

    return rules;
  }

  private getCodeStyleGuidelines(analysis: AnalysisData | null): string {
    if (!analysis || !analysis.code || !analysis.code.styleGuide) {
      return `- Use consistent indentation
- Use meaningful variable and function names
- Keep functions small and focused
- Follow DRY (Don't Repeat Yourself) principle`;
    }

    const { styleGuide } = analysis.code;

    return `- Use ${styleGuide.indentation} for indentation (${styleGuide.indentSize} ${styleGuide.indentation})
- Use ${styleGuide.quotes} quotes for strings
- ${styleGuide.semicolons ? 'Always use' : 'Do not use'} semicolons
- Keep lines under 100 characters
- Use meaningful and descriptive names
- One component/class per file
- Extract complex logic into separate functions`;
  }

  private getBestPractices(analysis: AnalysisData | null): string {
    const practices: string[] = [
      'Write clean, readable, and maintainable code',
      'Follow SOLID principles',
      'Use meaningful variable and function names',
      'Keep functions small and focused (single responsibility)',
      'Avoid deep nesting (max 3 levels)',
      'Handle errors appropriately',
      'Write self-documenting code',
      'Refactor when necessary',
    ];

    if (analysis?.framework?.name?.includes('React')) {
      practices.push('Prefer functional components over class components');
      practices.push('Use hooks for state management');
      practices.push('Keep components small and reusable');
    }

    if (analysis?.framework?.name?.includes('Express') || analysis?.framework?.name?.includes('Next')) {
      practices.push('Implement proper error handling middleware');
      practices.push('Validate input data');
      practices.push('Use environment variables for configuration');
    }

    return practices.map((p) => `- ${p}`).join('\n');
  }

  private getNamingConventions(analysis: AnalysisData | null): string {
    const conventions = analysis?.code?.namingConventions || {
      functions: 'camelCase',
      classes: 'PascalCase',
      variables: 'camelCase',
    };

    return `- Functions: ${conventions.functions}
- Classes: ${conventions.classes}
- Variables: ${conventions.variables}
- Constants: UPPER_SNAKE_CASE
- Files: kebab-case or PascalCase (for components)`;
  }
}
