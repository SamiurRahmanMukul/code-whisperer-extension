import * as fs from "fs";
import * as path from "path";
import * as ts from "typescript";
import * as vscode from "vscode";
import { KnowledgeBaseManager } from "./knowledgeBase";
import { ScanOptions } from "./types";

export class PatternCollector {
  private kbManager: KnowledgeBaseManager;
  private workspaceRoot: string;

  constructor(kbManager: KnowledgeBaseManager, workspaceRoot: string) {
    this.kbManager = kbManager;
    this.workspaceRoot = workspaceRoot;
  }

  async scanWorkspace(options: ScanOptions): Promise<void> {
    const startTime = Date.now();
    console.log("Starting workspace scan...");

    try {
      const files = await this.findSourceFiles(options);
      console.log(`Found ${files.length} files to scan`);

      let scannedFiles = 0;
      const totalFiles = files.length;

      // Show progress
      await vscode.window.withProgress(
        {
          location: vscode.ProgressLocation.Notification,
          title: "Code Whisperer: Scanning workspace",
          cancellable: true,
        },
        async (progress, token) => {
          for (const file of files) {
            if (token.isCancellationRequested) {
              break;
            }

            try {
              await this.scanFile(file);
              scannedFiles++;

              progress.report({
                increment: 100 / totalFiles,
                message: `${scannedFiles}/${totalFiles} files scanned`,
              });
            } catch (error) {
              console.error(`Error scanning file ${file}:`, error);
            }
          }
        }
      );

      this.kbManager.updateMetadata(totalFiles, scannedFiles, options.excludePatterns);
      await this.kbManager.save();

      const duration = Date.now() - startTime;
      console.log(`Scan completed in ${duration}ms. Scanned ${scannedFiles}/${totalFiles} files.`);

      vscode.window.showInformationMessage(`Code Whisperer: Scanned ${scannedFiles} files in ${Math.round(duration / 1000)}s`);
    } catch (error) {
      console.error("Error during workspace scan:", error);
      vscode.window.showErrorMessage("Failed to scan workspace");
    }
  }

  private async findSourceFiles(options: ScanOptions): Promise<string[]> {
    const files: string[] = [];
    const excludePatterns = ["**/node_modules/**", "**/dist/**", "**/build/**", "**/out/**", "**/.git/**", "**/*.d.ts", ...options.excludePatterns];

    const includePatterns = options.includePatterns.length > 0 ? options.includePatterns : ["**/*.ts", "**/*.tsx", "**/*.js", "**/*.jsx"];

    for (const pattern of includePatterns) {
      const foundFiles = await vscode.workspace.findFiles(pattern, `{${excludePatterns.join(",")}}`);

      files.push(...foundFiles.map((uri) => uri.fsPath));
    }

    // Remove duplicates and filter by depth
    const uniqueFiles = [...new Set(files)];
    return uniqueFiles.filter((file) => this.isWithinDepthLimit(file, options.maxDepth));
  }

  private isWithinDepthLimit(filePath: string, maxDepth: number): boolean {
    const relativePath = path.relative(this.workspaceRoot, filePath);
    const depth = relativePath.split(path.sep).length - 1;
    return depth <= maxDepth;
  }

  private async scanFile(filePath: string): Promise<void> {
    try {
      const content = await fs.promises.readFile(filePath, "utf8");
      const sourceFile = ts.createSourceFile(filePath, content, ts.ScriptTarget.Latest, true);

      this.visitNode(sourceFile);
    } catch (error) {
      console.error(`Error reading file ${filePath}:`, error);
    }
  }

  private visitNode(node: ts.Node): void {
    switch (node.kind) {
      case ts.SyntaxKind.ImportDeclaration:
        this.processImportDeclaration(node as ts.ImportDeclaration);
        break;
      case ts.SyntaxKind.FunctionDeclaration:
        this.processFunctionDeclaration(node as ts.FunctionDeclaration);
        break;
      case ts.SyntaxKind.MethodDeclaration:
        this.processMethodDeclaration(node as ts.MethodDeclaration);
        break;
      case ts.SyntaxKind.CallExpression:
        this.processCallExpression(node as ts.CallExpression);
        break;
      case ts.SyntaxKind.TryStatement:
        this.processTryStatement(node as ts.TryStatement);
        break;
      case ts.SyntaxKind.AwaitExpression:
        this.processAwaitExpression(node as ts.AwaitExpression);
        break;
    }

    ts.forEachChild(node, (child) => this.visitNode(child));
  }

  private processImportDeclaration(node: ts.ImportDeclaration): void {
    const moduleSpecifier = node.moduleSpecifier;
    if (ts.isStringLiteral(moduleSpecifier)) {
      const source = moduleSpecifier.text;

      if (node.importClause) {
        // Default import
        if (node.importClause.name) {
          this.kbManager.addImportPattern(source, node.importClause.name.text, true);
        }

        // Named imports
        if (node.importClause.namedBindings && ts.isNamedImports(node.importClause.namedBindings)) {
          for (const element of node.importClause.namedBindings.elements) {
            this.kbManager.addImportPattern(source, element.name.text, false);
          }
        }

        // Namespace import
        if (node.importClause.namedBindings && ts.isNamespaceImport(node.importClause.namedBindings)) {
          this.kbManager.addImportPattern(source, node.importClause.namedBindings.name.text, false);
        }
      }
    }
  }

  private processFunctionDeclaration(node: ts.FunctionDeclaration): void {
    if (node.name) {
      const name = node.name.text;
      const parameters = node.parameters.map((param) => (param.name.kind === ts.SyntaxKind.Identifier ? (param.name as ts.Identifier).text : "unknown"));

      let returnType: string | undefined;
      if (node.type) {
        returnType = node.type.getText();
      }

      this.kbManager.addFunctionPattern(name, undefined, returnType, parameters);
    }
  }

  private processMethodDeclaration(node: ts.MethodDeclaration): void {
    if (node.name && ts.isIdentifier(node.name)) {
      const name = node.name.text;
      const parameters = node.parameters.map((param) => (param.name.kind === ts.SyntaxKind.Identifier ? (param.name as ts.Identifier).text : "unknown"));

      let returnType: string | undefined;
      if (node.type) {
        returnType = node.type.getText();
      }

      this.kbManager.addFunctionPattern(name, undefined, returnType, parameters);
    }
  }

  private processCallExpression(node: ts.CallExpression): void {
    const expression = node.expression;

    if (ts.isIdentifier(expression)) {
      this.kbManager.addFunctionPattern(expression.text);
    } else if (ts.isPropertyAccessExpression(expression) && ts.isIdentifier(expression.name)) {
      this.kbManager.addFunctionPattern(expression.name.text);

      // Track API patterns
      const fullCall = expression.getText();
      if (fullCall.includes("fetch(")) {
        this.kbManager.addStylePattern("api", "fetch", fullCall);
      } else if (fullCall.includes("axios")) {
        this.kbManager.addStylePattern("api", "axios", fullCall);
      }
    }
  }

  private processTryStatement(node: ts.TryStatement): void {
    this.kbManager.addStylePattern("errorHandling", "tryCatch", node.getText().substring(0, 100));
  }

  private processAwaitExpression(node: ts.AwaitExpression): void {
    this.kbManager.addStylePattern("async", "await", node.getText().substring(0, 100));
  }

  async scanSingleFile(filePath: string): Promise<void> {
    await this.scanFile(filePath);
    await this.kbManager.save();
  }
}
