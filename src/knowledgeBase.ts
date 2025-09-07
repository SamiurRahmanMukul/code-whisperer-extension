import * as fs from "fs";
import * as path from "path";
import * as vscode from "vscode";
import { FunctionPattern, ImportPattern, KnowledgeBase, StylePattern } from "./types";

export class KnowledgeBaseManager {
  private knowledgeBase: KnowledgeBase;
  private readonly kbFileName = "code-whisperer-kb.json";
  private workspaceRoot: string;

  constructor(workspaceRoot: string) {
    this.workspaceRoot = workspaceRoot;
    this.knowledgeBase = this.createEmptyKB();
  }

  private createEmptyKB(): KnowledgeBase {
    return {
      version: "1.0.0",
      lastUpdated: Date.now(),
      projectPath: this.workspaceRoot,
      imports: {},
      functions: {},
      styles: {},
      metadata: {
        totalFiles: 0,
        scannedFiles: 0,
        excludedPaths: [],
      },
    };
  }

  private getKBPath(): string {
    return path.join(this.workspaceRoot, ".vscode", this.kbFileName);
  }

  async load(): Promise<void> {
    try {
      const kbPath = this.getKBPath();
      if (fs.existsSync(kbPath)) {
        const data = await fs.promises.readFile(kbPath, "utf8");
        this.knowledgeBase = JSON.parse(data);
        console.log("Knowledge base loaded successfully");
      } else {
        console.log("No existing knowledge base found, starting fresh");
      }
    } catch (error) {
      console.error("Error loading knowledge base:", error);
      vscode.window.showWarningMessage("Failed to load existing knowledge base. Starting fresh.");
      this.knowledgeBase = this.createEmptyKB();
    }
  }

  async save(): Promise<void> {
    try {
      const kbPath = this.getKBPath();
      const kbDir = path.dirname(kbPath);

      // Ensure .vscode directory exists
      if (!fs.existsSync(kbDir)) {
        await fs.promises.mkdir(kbDir, { recursive: true });
      }

      this.knowledgeBase.lastUpdated = Date.now();
      await fs.promises.writeFile(kbPath, JSON.stringify(this.knowledgeBase, null, 2));
      console.log("Knowledge base saved successfully");
    } catch (error) {
      console.error("Error saving knowledge base:", error);
      vscode.window.showErrorMessage("Failed to save knowledge base");
    }
  }

  addImportPattern(source: string, specifier: string, isDefault: boolean): void {
    const key = `${source}::${specifier}`;
    if (this.knowledgeBase.imports[key]) {
      this.knowledgeBase.imports[key].count++;
      this.knowledgeBase.imports[key].lastSeen = Date.now();
    } else {
      this.knowledgeBase.imports[key] = {
        source,
        specifier,
        count: 1,
        isDefault,
        lastSeen: Date.now(),
      };
    }
  }

  addFunctionPattern(name: string, signature?: string, returnType?: string, parameters?: string[]): void {
    if (this.knowledgeBase.functions[name]) {
      this.knowledgeBase.functions[name].count++;
      this.knowledgeBase.functions[name].lastSeen = Date.now();
    } else {
      this.knowledgeBase.functions[name] = {
        name,
        count: 1,
        signature,
        returnType,
        parameters,
        lastSeen: Date.now(),
      };
    }
  }

  addStylePattern(category: string, pattern: string, example: string): void {
    const key = `${category}::${pattern}`;
    if (this.knowledgeBase.styles[key]) {
      this.knowledgeBase.styles[key].count++;
      this.knowledgeBase.styles[key].lastSeen = Date.now();
      // Add example if not already present
      if (!this.knowledgeBase.styles[key].examples.includes(example)) {
        this.knowledgeBase.styles[key].examples.push(example);
        // Keep only the 5 most recent examples
        if (this.knowledgeBase.styles[key].examples.length > 5) {
          this.knowledgeBase.styles[key].examples = this.knowledgeBase.styles[key].examples.slice(-5);
        }
      }
    } else {
      this.knowledgeBase.styles[key] = {
        category,
        pattern,
        count: 1,
        examples: [example],
        lastSeen: Date.now(),
      };
    }
  }

  getTopImports(limit: number = 10): ImportPattern[] {
    return Object.values(this.knowledgeBase.imports)
      .sort((a, b) => b.count - a.count)
      .slice(0, limit);
  }

  getTopFunctions(limit: number = 10): FunctionPattern[] {
    return Object.values(this.knowledgeBase.functions)
      .sort((a, b) => b.count - a.count)
      .slice(0, limit);
  }

  getTopStyles(limit: number = 10): StylePattern[] {
    return Object.values(this.knowledgeBase.styles)
      .sort((a, b) => b.count - a.count)
      .slice(0, limit);
  }

  findSimilarImports(source: string): ImportPattern[] {
    return Object.values(this.knowledgeBase.imports)
      .filter((imp) => imp.source.includes(source) || source.includes(imp.source))
      .sort((a, b) => b.count - a.count);
  }

  findSimilarFunctions(name: string): FunctionPattern[] {
    const lowerName = name.toLowerCase();
    return Object.values(this.knowledgeBase.functions)
      .filter((func) => func.name.toLowerCase().includes(lowerName) || lowerName.includes(func.name.toLowerCase()))
      .sort((a, b) => b.count - a.count);
  }

  getKnowledgeBase(): KnowledgeBase {
    return { ...this.knowledgeBase };
  }

  updateMetadata(totalFiles: number, scannedFiles: number, excludedPaths: string[]): void {
    this.knowledgeBase.metadata = {
      totalFiles,
      scannedFiles,
      excludedPaths,
    };
  }

  async exportToFile(filePath: string): Promise<void> {
    try {
      await fs.promises.writeFile(filePath, JSON.stringify(this.knowledgeBase, null, 2));
      vscode.window.showInformationMessage(`Knowledge base exported to ${filePath}`);
    } catch (error) {
      console.error("Error exporting knowledge base:", error);
      vscode.window.showErrorMessage("Failed to export knowledge base");
    }
  }

  async importFromFile(filePath: string): Promise<void> {
    try {
      const data = await fs.promises.readFile(filePath, "utf8");
      const importedKB: KnowledgeBase = JSON.parse(data);

      // Merge with existing knowledge base
      this.mergeKnowledgeBases(importedKB);
      await this.save();

      vscode.window.showInformationMessage("Knowledge base imported successfully");
    } catch (error) {
      console.error("Error importing knowledge base:", error);
      vscode.window.showErrorMessage("Failed to import knowledge base");
    }
  }

  private mergeKnowledgeBases(importedKB: KnowledgeBase): void {
    // Merge imports
    for (const [key, pattern] of Object.entries(importedKB.imports)) {
      if (this.knowledgeBase.imports[key]) {
        this.knowledgeBase.imports[key].count += pattern.count;
        this.knowledgeBase.imports[key].lastSeen = Math.max(this.knowledgeBase.imports[key].lastSeen, pattern.lastSeen);
      } else {
        this.knowledgeBase.imports[key] = { ...pattern };
      }
    }

    // Merge functions
    for (const [key, pattern] of Object.entries(importedKB.functions)) {
      if (this.knowledgeBase.functions[key]) {
        this.knowledgeBase.functions[key].count += pattern.count;
        this.knowledgeBase.functions[key].lastSeen = Math.max(this.knowledgeBase.functions[key].lastSeen, pattern.lastSeen);
      } else {
        this.knowledgeBase.functions[key] = { ...pattern };
      }
    }

    // Merge styles
    for (const [key, pattern] of Object.entries(importedKB.styles)) {
      if (this.knowledgeBase.styles[key]) {
        this.knowledgeBase.styles[key].count += pattern.count;
        this.knowledgeBase.styles[key].lastSeen = Math.max(this.knowledgeBase.styles[key].lastSeen, pattern.lastSeen);
        // Merge examples
        const combinedExamples = [...this.knowledgeBase.styles[key].examples, ...pattern.examples];
        this.knowledgeBase.styles[key].examples = [...new Set(combinedExamples)].slice(-5);
      } else {
        this.knowledgeBase.styles[key] = { ...pattern };
      }
    }
  }

  clear(): void {
    this.knowledgeBase = this.createEmptyKB();
  }
}
