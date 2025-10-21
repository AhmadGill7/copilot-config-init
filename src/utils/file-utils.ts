import fs from 'fs-extra';
import path from 'path';

export class FileUtils {
  constructor(private projectPath: string) {}

  async hasProjectFiles(): Promise<boolean> {
    const files = await fs.readdir(this.projectPath);
    const significantFiles = files.filter(
      (f) => !f.startsWith('.') && f !== 'node_modules' && f !== 'package-lock.json'
    );
    return significantFiles.length > 0;
  }

  async fileExists(filePath: string): Promise<boolean> {
    return fs.pathExists(path.join(this.projectPath, filePath));
  }

  async writeFile(filePath: string, content: string): Promise<void> {
    const fullPath = path.join(this.projectPath, filePath);
    await fs.ensureDir(path.dirname(fullPath));
    await fs.writeFile(fullPath, content, 'utf-8');
  }

  async readFile(filePath: string): Promise<string> {
    const fullPath = path.join(this.projectPath, filePath);
    return fs.readFile(fullPath, 'utf-8');
  }

  async ensureDir(dirPath: string): Promise<void> {
    await fs.ensureDir(path.join(this.projectPath, dirPath));
  }

  async saveAnalysis(analysis: unknown): Promise<void> {
    const analysisPath = path.join(this.projectPath, '.ai-agent', 'analysis.json');
    await fs.ensureDir(path.dirname(analysisPath));
    await fs.writeJson(analysisPath, analysis, { spaces: 2 });
  }

  async loadAnalysis(): Promise<unknown> {
    try {
      const analysisPath = path.join(this.projectPath, '.ai-agent', 'analysis.json');
      return await fs.readJson(analysisPath);
    } catch (error) {
      return null;
    }
  }
}
