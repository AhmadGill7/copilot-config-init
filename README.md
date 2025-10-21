# 🤖 AI Agent Init

**AI Agent Project Assistant** - Automatically generate context-aware instructions and guidelines for AI coding assistants like GitHub Copilot, Cursor AI, VS Code Copilot, and more.

[![npm version](https://badge.fury.io/js/ai-agent-init.svg)](https://www.npmjs.com/package/ai-agent-init)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

## 🎯 Overview

`ai-agent-init` is an npm package that enhances AI-powered development by automatically analyzing your project and generating tailored instructions that help AI assistants better understand your codebase, follow your coding standards, and maintain consistency.

### Key Features

- 📊 **Project Analysis**: Automatically detects framework, structure, and coding patterns
- 🏗️ **Structure Detection**: Identifies and validates project organization
- 🎨 **Code Style Analysis**: Extracts coding conventions and style guidelines
- 📝 **Auto Documentation**: Generates comprehensive project documentation
- 🤖 **Multi-AI Support**: Creates config files for GitHub Copilot, Cursor, VS Code, and more
- 🚀 **Project Bootstrapping**: Quick-start templates for popular frameworks
- 💡 **Best Practices**: Suggests improvements based on industry standards

## 📦 Installation

### Global Installation

```bash
npm install -g ai-agent-init
```

### NPX (No Installation)

```bash
npx ai-agent-init init
```

## 🚀 Quick Start

### Initialize an Existing Project

Navigate to your project directory and run:

```bash
npx ai-agent-init init
```

This will:
1. Analyze your project structure
2. Detect the framework and technologies
3. Generate AI instruction files
4. Create comprehensive documentation

### Create a New Project

```bash
npx ai-agent-init init --template nextjs
```

Available templates:
- `react-vite` - React app with Vite
- `nextjs` - Next.js application
- `express` - Express.js API server
- `mern` - Full MERN stack
- `hardhat` - Ethereum smart contracts
- `ts-library` - TypeScript library
- `node-cli` - Node.js CLI tool

## 📖 Usage

### Commands

#### `init` - Initialize AI Configuration

```bash
ai-agent-init init [options]
```

**Options:**
- `-f, --force` - Overwrite existing configuration
- `-t, --template <type>` - Specify project template
- `--skip-analysis` - Skip code analysis

**Example:**
```bash
ai-agent-init init --template react-vite
```

#### `analyze` - Analyze Project

```bash
ai-agent-init analyze [options]
```

Analyzes your project and generates a detailed report.

**Options:**
- `-o, --output <path>` - Save analysis report to file

**Example:**
```bash
ai-agent-init analyze --output analysis-report.md
```

#### `docs` - Generate Documentation

```bash
ai-agent-init docs [options]
```

Generates comprehensive project documentation.

**Options:**
- `-f, --force` - Overwrite existing documentation

**Example:**
```bash
ai-agent-init docs --force
```

## 📁 Generated Files

### AI Instruction Files

- `.github/copilot-instructions.md` - GitHub Copilot instructions
- `.cursorrules` - Cursor AI rules
- `.vscode/ai-instructions.md` - VS Code AI instructions
- `.aiconfig.json` - Universal AI configuration

### Documentation

- `docs/technical-requirements.md` - Technical specifications
- `docs/best-practices.md` - Coding standards and guidelines
- `docs/architecture.md` - Project architecture overview
- `docs/ai-instructions.md` - AI assistant guidelines

### Analysis Data

- `.ai-agent/analysis.json` - Cached analysis results

## 🎨 What Gets Analyzed?

### Project Structure
- Directory organization
- File naming conventions
- Separation of concerns
- Best practice compliance

### Code Patterns
- Coding style (indentation, quotes, semicolons)
- Naming conventions (camelCase, PascalCase, etc.)
- Common patterns (React Hooks, async/await, etc.)
- Language-specific features

### Framework Detection
- Automatically identifies:
  - React, Next.js, Vue
  - Express, NestJS
  - Hardhat, Truffle
  - And more...

## 🤖 How It Helps AI Assistants

The generated instruction files help AI assistants:

1. **Understand Context**: Know what framework and technologies you're using
2. **Follow Standards**: Adhere to your project's coding style
3. **Maintain Structure**: Keep files organized properly
4. **Break Down Tasks**: Decompose complex features into smaller tasks
5. **Write Better Code**: Follow best practices and patterns
6. **Stay Consistent**: Match existing code patterns

## 🛠️ Configuration

### Custom Configuration

You can customize the generated instructions by editing the config files after generation.

### Re-analysis

Run the analysis command again to update the configuration based on code changes:

```bash
ai-agent-init analyze
```

## 📋 Example Workflow

1. **Create or Navigate to Project**
   ```bash
   mkdir my-app && cd my-app
   ```

2. **Initialize AI Agent**
   ```bash
   npx ai-agent-init init --template nextjs
   ```

3. **Review Generated Files**
   - Check `.github/copilot-instructions.md`
   - Review `docs/` folder

4. **Start Coding**
   - Open in VS Code, Cursor, or your preferred IDE
   - AI assistants will follow your project guidelines

5. **Update as Needed**
   ```bash
   ai-agent-init analyze
   ai-agent-init docs --force
   ```

## 🎯 Supported Frameworks

### Frontend
- React (Vite, CRA)
- Next.js
- Vue.js
- Angular (coming soon)

### Backend
- Express.js
- NestJS
- Fastify (coming soon)

### Full Stack
- MERN Stack
- T3 Stack (coming soon)

### Blockchain
- Hardhat
- Truffle

### Other
- TypeScript Libraries
- Node.js CLI Tools

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

MIT © [Your Name]

## 🙏 Acknowledgments

- Inspired by the need for better AI-assisted development
- Built for developers who want consistent, high-quality AI assistance

## 📞 Support

- 📧 Email: your.email@example.com
- 🐛 Issues: [GitHub Issues](https://github.com/yourusername/ai-agent-init/issues)
- 💬 Discussions: [GitHub Discussions](https://github.com/yourusername/ai-agent-init/discussions)

## 🗺️ Roadmap

- [ ] Support for more frameworks (Angular, Svelte, etc.)
- [ ] Interactive CLI with better prompts
- [ ] Custom template creation
- [ ] Git hook integration
- [ ] Continuous analysis mode
- [ ] VS Code extension
- [ ] AI model fine-tuning support

---

**Made with ❤️ for better AI-assisted development**
