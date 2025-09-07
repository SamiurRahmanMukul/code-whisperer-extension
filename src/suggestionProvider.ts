import * as vscode from "vscode";
import { PatternSuggestion } from "./types";

export class SuggestionProvider implements vscode.CodeActionProvider {
  private suggestions: Map<string, PatternSuggestion[]> = new Map();
  private diagnosticCollection: vscode.DiagnosticCollection;

  constructor() {
    this.diagnosticCollection = vscode.languages.createDiagnosticCollection("codeWhisperer");
  }

  static readonly providedCodeActionKinds = [vscode.CodeActionKind.QuickFix, vscode.CodeActionKind.Refactor];

  provideCodeActions(document: vscode.TextDocument, range: vscode.Range | vscode.Selection, context: vscode.CodeActionContext, token: vscode.CancellationToken): vscode.CodeAction[] {
    const actions: vscode.CodeAction[] = [];
    const documentUri = document.uri.toString();
    const suggestions = this.suggestions.get(documentUri) || [];

    for (const suggestion of suggestions) {
      const suggestionRange = new vscode.Range(suggestion.range.start.line, suggestion.range.start.character, suggestion.range.end.line, suggestion.range.end.character);

      if (range.intersection(suggestionRange)) {
        const action = this.createCodeAction(suggestion, document, suggestionRange);
        actions.push(action);
      }
    }

    return actions;
  }

  private createCodeAction(suggestion: PatternSuggestion, document: vscode.TextDocument, range: vscode.Range): vscode.CodeAction {
    const action = new vscode.CodeAction(`💡 Use ${suggestion.suggested} (${Math.round(suggestion.confidence * 100)}% team preference)`, vscode.CodeActionKind.QuickFix);

    action.edit = new vscode.WorkspaceEdit();
    action.edit.replace(document.uri, range, suggestion.suggested);

    action.diagnostics = [this.createDiagnostic(suggestion, range)];
    action.isPreferred = suggestion.confidence > 0.8;

    return action;
  }

  private createDiagnostic(suggestion: PatternSuggestion, range: vscode.Range): vscode.Diagnostic {
    const diagnostic = new vscode.Diagnostic(range, suggestion.reason, vscode.DiagnosticSeverity.Information);

    diagnostic.source = "Code Whisperer";
    diagnostic.code = `${suggestion.type}-suggestion`;

    return diagnostic;
  }

  updateSuggestions(document: vscode.TextDocument, suggestions: PatternSuggestion[]): void {
    const documentUri = document.uri.toString();
    this.suggestions.set(documentUri, suggestions);

    // Update diagnostics
    const diagnostics = suggestions.map((suggestion) => {
      const range = new vscode.Range(suggestion.range.start.line, suggestion.range.start.character, suggestion.range.end.line, suggestion.range.end.character);
      return this.createDiagnostic(suggestion, range);
    });

    this.diagnosticCollection.set(document.uri, diagnostics);
  }

  clearSuggestions(document: vscode.TextDocument): void {
    const documentUri = document.uri.toString();
    this.suggestions.delete(documentUri);
    this.diagnosticCollection.delete(document.uri);
  }

  dispose(): void {
    this.diagnosticCollection.dispose();
    this.suggestions.clear();
  }
}

export class InlineCompletionProvider implements vscode.InlineCompletionItemProvider {
  private suggestions: Map<string, PatternSuggestion[]> = new Map();

  provideInlineCompletionItems(document: vscode.TextDocument, position: vscode.Position, context: vscode.InlineCompletionContext, token: vscode.CancellationToken): vscode.ProviderResult<vscode.InlineCompletionItem[] | vscode.InlineCompletionList> {
    const documentUri = document.uri.toString();
    const suggestions = this.suggestions.get(documentUri) || [];

    const items: vscode.InlineCompletionItem[] = [];

    for (const suggestion of suggestions) {
      const suggestionRange = new vscode.Range(suggestion.range.start.line, suggestion.range.start.character, suggestion.range.end.line, suggestion.range.end.character);

      // Check if position is within or right after the suggestion range
      if (suggestionRange.contains(position) || (suggestionRange.end.line === position.line && suggestionRange.end.character === position.character)) {
        const item = new vscode.InlineCompletionItem(suggestion.suggested, suggestionRange);

        item.command = {
          title: "Accept Code Whisperer suggestion",
          command: "codeWhisperer.acceptSuggestion",
          arguments: [suggestion],
        };

        items.push(item);
      }
    }

    return items;
  }

  updateSuggestions(document: vscode.TextDocument, suggestions: PatternSuggestion[]): void {
    const documentUri = document.uri.toString();
    this.suggestions.set(documentUri, suggestions);
  }

  clearSuggestions(document: vscode.TextDocument): void {
    const documentUri = document.uri.toString();
    this.suggestions.delete(documentUri);
  }
}

export class HoverProvider implements vscode.HoverProvider {
  private suggestions: Map<string, PatternSuggestion[]> = new Map();

  provideHover(document: vscode.TextDocument, position: vscode.Position, token: vscode.CancellationToken): vscode.ProviderResult<vscode.Hover> {
    const documentUri = document.uri.toString();
    const suggestions = this.suggestions.get(documentUri) || [];

    for (const suggestion of suggestions) {
      const suggestionRange = new vscode.Range(suggestion.range.start.line, suggestion.range.start.character, suggestion.range.end.line, suggestion.range.end.character);

      if (suggestionRange.contains(position)) {
        const markdown = new vscode.MarkdownString();
        markdown.isTrusted = true;

        markdown.appendMarkdown(`**Code Whisperer Suggestion** 🤖\n\n`);
        markdown.appendMarkdown(`**Current:** \`${suggestion.current}\`\n\n`);
        markdown.appendMarkdown(`**Suggested:** \`${suggestion.suggested}\`\n\n`);
        markdown.appendMarkdown(`**Confidence:** ${Math.round(suggestion.confidence * 100)}%\n\n`);
        markdown.appendMarkdown(`**Reason:** ${suggestion.reason}\n\n`);

        markdown.appendMarkdown(`[Apply Suggestion](command:codeWhisperer.applySuggestion?${encodeURIComponent(JSON.stringify(suggestion))}) | `);
        markdown.appendMarkdown(`[Ignore Once](command:codeWhisperer.ignoreSuggestion?${encodeURIComponent(JSON.stringify(suggestion))}) | `);
        markdown.appendMarkdown(`[Don't Show Again](command:codeWhisperer.disableSuggestionType?${encodeURIComponent(JSON.stringify(suggestion))})`);

        return new vscode.Hover(markdown, suggestionRange);
      }
    }

    return undefined;
  }

  updateSuggestions(document: vscode.TextDocument, suggestions: PatternSuggestion[]): void {
    const documentUri = document.uri.toString();
    this.suggestions.set(documentUri, suggestions);
  }

  clearSuggestions(document: vscode.TextDocument): void {
    const documentUri = document.uri.toString();
    this.suggestions.delete(documentUri);
  }
}
