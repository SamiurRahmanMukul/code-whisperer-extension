import * as ts from "typescript";
import * as vscode from "vscode";
import { KnowledgeBaseManager } from "./knowledgeBase";
import { ExtensionConfig, PatternSuggestion } from "./types";

export class PatternDetector {
  private kbManager: KnowledgeBaseManager;
  private config: ExtensionConfig;

  constructor(kbManager: KnowledgeBaseManager, config: ExtensionConfig) {
    this.kbManager = kbManager;
    this.config = config;
  }

  updateConfig(config: ExtensionConfig): void {
    this.config = config;
  }

  analyzeDocument(document: vscode.TextDocument): PatternSuggestion[] {
    if (!this.config.enabled) {
      return [];
    }

    const suggestions: PatternSuggestion[] = [];
    const text = document.getText();

    try {
      const sourceFile = ts.createSourceFile(document.fileName, text, ts.ScriptTarget.Latest, true);

      this.visitNodeForSuggestions(sourceFile, document, suggestions);
    } catch (error) {
      console.error("Error analyzing document:", error);
    }

    return suggestions.filter((s) => s.confidence >= this.config.suggestionThreshold);
  }

  analyzeChange(document: vscode.TextDocument, change: vscode.TextDocumentContentChangeEvent): PatternSuggestion[] {
    if (!this.config.enabled || change.text.trim().length === 0) {
      return [];
    }

    const suggestions: PatternSuggestion[] = [];

    // Analyze import statements
    if (change.text.includes("import")) {
      const importSuggestions = this.analyzeImportChange(document, change);
      suggestions.push(...importSuggestions);
    }

    // Analyze function calls
    if (change.text.includes("(")) {
      const functionSuggestions = this.analyzeFunctionCall(document, change);
      suggestions.push(...functionSuggestions);
    }

    // Analyze API patterns
    if (change.text.includes("fetch") || change.text.includes("axios")) {
      const apiSuggestions = this.analyzeApiPattern(document, change);
      suggestions.push(...apiSuggestions);
    }

    return suggestions.filter((s) => s.confidence >= this.config.suggestionThreshold);
  }

  private visitNodeForSuggestions(node: ts.Node, document: vscode.TextDocument, suggestions: PatternSuggestion[]): void {
    switch (node.kind) {
      case ts.SyntaxKind.ImportDeclaration:
        this.analyzeImportDeclaration(node as ts.ImportDeclaration, document, suggestions);
        break;
      case ts.SyntaxKind.CallExpression:
        this.analyzeCallExpression(node as ts.CallExpression, document, suggestions);
        break;
    }

    ts.forEachChild(node, (child) => this.visitNodeForSuggestions(child, document, suggestions));
  }

  private analyzeImportDeclaration(node: ts.ImportDeclaration, document: vscode.TextDocument, suggestions: PatternSuggestion[]): void {
    const moduleSpecifier = node.moduleSpecifier;
    if (!ts.isStringLiteral(moduleSpecifier)) {
      return;
    }

    const source = moduleSpecifier.text;
    const similarImports = this.kbManager.findSimilarImports(source);

    if (similarImports.length > 0) {
      const topImport = similarImports[0];
      const currentImportText = node.getText();

      // Check if there's a more popular way to import from this source
      const totalImportsFromSource = similarImports.reduce((sum, imp) => sum + imp.count, 0);
      const confidence = topImport.count / totalImportsFromSource;

      if (confidence > 0.6 && !currentImportText.includes(topImport.specifier)) {
        const range = this.getNodeRange(node, document);
        suggestions.push({
          type: "import",
          current: currentImportText,
          suggested: this.generateImportSuggestion(topImport),
          confidence,
          reason: `This project commonly uses '${topImport.specifier}' from '${source}' (used ${topImport.count} times)`,
          range,
        });
      }
    }
  }

  private analyzeCallExpression(node: ts.CallExpression, document: vscode.TextDocument, suggestions: PatternSuggestion[]): void {
    const expression = node.expression;
    let functionName: string | undefined;

    if (ts.isIdentifier(expression)) {
      functionName = expression.text;
    } else if (ts.isPropertyAccessExpression(expression) && ts.isIdentifier(expression.name)) {
      functionName = expression.name.text;
    }

    if (functionName) {
      const similarFunctions = this.kbManager.findSimilarFunctions(functionName);

      if (similarFunctions.length > 1) {
        const topFunction = similarFunctions[0];
        const currentFunction = similarFunctions.find((f) => f.name === functionName);

        if (currentFunction && topFunction.name !== functionName && topFunction.count > currentFunction.count * 2) {
          const range = this.getNodeRange(expression, document);
          const confidence = topFunction.count / (topFunction.count + currentFunction.count);

          suggestions.push({
            type: "function",
            current: functionName,
            suggested: topFunction.name,
            confidence,
            reason: `This project commonly uses '${topFunction.name}' instead (used ${topFunction.count} vs ${currentFunction.count} times)`,
            range,
          });
        }
      }
    }
  }

  private analyzeImportChange(document: vscode.TextDocument, change: vscode.TextDocumentContentChangeEvent): PatternSuggestion[] {
    const suggestions: PatternSuggestion[] = [];
    const line = document.lineAt(change.range.start.line);
    const lineText = line.text;

    // Simple regex to detect import statements
    const importMatch = lineText.match(/import\s+.*\s+from\s+['"]([^'"]+)['"]/);
    if (importMatch) {
      const source = importMatch[1];
      const similarImports = this.kbManager.findSimilarImports(source);

      if (similarImports.length > 0) {
        const topImport = similarImports[0];
        const confidence = 0.8; // High confidence for import suggestions

        suggestions.push({
          type: "import",
          current: lineText.trim(),
          suggested: this.generateImportSuggestion(topImport),
          confidence,
          reason: `Consider using the team's preferred import pattern for '${source}'`,
          range: {
            start: { line: change.range.start.line, character: 0 },
            end: { line: change.range.start.line, character: lineText.length },
          },
        });
      }
    }

    return suggestions;
  }

  private analyzeFunctionCall(document: vscode.TextDocument, change: vscode.TextDocumentContentChangeEvent): PatternSuggestion[] {
    const suggestions: PatternSuggestion[] = [];

    // Extract function name from the change
    const functionMatch = change.text.match(/(\w+)\s*\(/);
    if (functionMatch) {
      const functionName = functionMatch[1];
      const similarFunctions = this.kbManager.findSimilarFunctions(functionName);

      if (similarFunctions.length > 1) {
        const topFunction = similarFunctions[0];
        if (topFunction.name !== functionName) {
          const confidence = 0.7;

          suggestions.push({
            type: "function",
            current: functionName,
            suggested: topFunction.name,
            confidence,
            reason: `Consider using '${topFunction.name}' which is more commonly used in this project`,
            range: {
              start: change.range.start,
              end: {
                line: change.range.start.line,
                character: change.range.start.character + functionName.length,
              },
            },
          });
        }
      }
    }

    return suggestions;
  }

  private analyzeApiPattern(document: vscode.TextDocument, change: vscode.TextDocumentContentChangeEvent): PatternSuggestion[] {
    const suggestions: PatternSuggestion[] = [];
    const kb = this.kbManager.getKnowledgeBase();

    // Check API patterns
    const fetchPattern = Object.values(kb.styles).find((s) => s.category === "api" && s.pattern === "fetch");
    const axiosPattern = Object.values(kb.styles).find((s) => s.category === "api" && s.pattern === "axios");

    if (fetchPattern && axiosPattern) {
      if (change.text.includes("fetch") && axiosPattern.count > fetchPattern.count * 2) {
        suggestions.push({
          type: "style",
          current: "fetch",
          suggested: "axios instance",
          confidence: 0.8,
          reason: `This project primarily uses axios for API calls (${axiosPattern.count} vs ${fetchPattern.count} occurrences)`,
          range: change.range,
        });
      } else if (change.text.includes("axios") && fetchPattern.count > axiosPattern.count * 2) {
        suggestions.push({
          type: "style",
          current: "axios",
          suggested: "fetch",
          confidence: 0.8,
          reason: `This project primarily uses fetch for API calls (${fetchPattern.count} vs ${axiosPattern.count} occurrences)`,
          range: change.range,
        });
      }
    }

    return suggestions;
  }

  private getNodeRange(
    node: ts.Node,
    document: vscode.TextDocument
  ): {
    start: { line: number; character: number };
    end: { line: number; character: number };
  } {
    const sourceFile = node.getSourceFile();
    const start = sourceFile.getLineAndCharacterOfPosition(node.getStart());
    const end = sourceFile.getLineAndCharacterOfPosition(node.getEnd());

    return {
      start: { line: start.line, character: start.character },
      end: { line: end.line, character: end.character },
    };
  }

  private generateImportSuggestion(importPattern: any): string {
    if (importPattern.isDefault) {
      return `import ${importPattern.specifier} from '${importPattern.source}';`;
    } else {
      return `import { ${importPattern.specifier} } from '${importPattern.source}';`;
    }
  }
}
