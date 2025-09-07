/**
 * Type definitions for Code Whisperer extension
 */

export interface ImportPattern {
  source: string;
  specifier: string;
  count: number;
  isDefault: boolean;
  lastSeen: number;
}

export interface FunctionPattern {
  name: string;
  count: number;
  signature?: string;
  returnType?: string;
  parameters?: string[];
  lastSeen: number;
}

export interface StylePattern {
  category: string;
  pattern: string;
  count: number;
  examples: string[];
  lastSeen: number;
}

export interface KnowledgeBase {
  version: string;
  lastUpdated: number;
  projectPath: string;
  imports: Record<string, ImportPattern>;
  functions: Record<string, FunctionPattern>;
  styles: Record<string, StylePattern>;
  metadata: {
    totalFiles: number;
    scannedFiles: number;
    excludedPaths: string[];
  };
}

export interface PatternSuggestion {
  type: "import" | "function" | "style";
  current: string;
  suggested: string;
  confidence: number;
  reason: string;
  range: {
    start: { line: number; character: number };
    end: { line: number; character: number };
  };
}

export interface ScanOptions {
  maxDepth: number;
  excludePatterns: string[];
  includePatterns: string[];
  fileTypes: string[];
}

export interface ExtensionConfig {
  enabled: boolean;
  suggestionThreshold: number;
  autoScan: boolean;
  scanDepth: number;
}
