# 🛠️ Development Guide - Code Whisperer

## 🏗️ Architecture Overview

Code Whisperer is built as a VS Code extension with the following core components:

### Core Components

```path
src/
├── extension.ts              # Main extension entry point
├── types.ts                 # TypeScript type definitions
├── knowledgeBase.ts         # Pattern storage and management
├── patternCollector.ts      # Codebase scanning and analysis
├── patternDetector.ts       # Real-time pattern detection
├── suggestionProvider.ts    # UI providers for suggestions
└── knowledgeBaseWebview.ts  # Dashboard webview
```

### Data Flow

```mermaid
graph TD
    A[VS Code Workspace] --> B[Pattern Collector]
    B --> C[Knowledge Base]
    C --> D[Pattern Detector]
    D --> E[Suggestion Providers]
    E --> F[VS Code UI]

    G[User Typing] --> D
    H[File Save] --> B
    I[Configuration Change] --> D
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- VS Code 1.103.0+
- TypeScript 5.9+

### Setup

```bash
# Clone the repository
git clone https://github.com/SamiurRahmanMukul/code-whisperer-extension.git
cd code-whisperer-extension

# Install dependencies
npm install

# Compile TypeScript
npm run compile

# Watch for changes during development
npm run watch
```

### Running the Extension

1. Open the project in VS Code
2. Press `F5` to launch Extension Development Host
3. Open a TypeScript/JavaScript project in the new window
4. The extension will activate automatically

## 🧪 Testing

### Manual Testing

Use the `example-project/` directory to test functionality:

1. Open `example-project/` in the Extension Development Host
2. Run "Code Whisperer: Rescan Project"
3. Edit files to trigger suggestions
4. Verify patterns are detected correctly

### Unit Tests

```bash
npm test
```

### Integration Testing

```bash
npm run test:integration
```

## 🏗️ Component Details

### KnowledgeBaseManager (`knowledgeBase.ts`)

**Purpose**: Manages pattern storage and retrieval

**Key Methods**:

- `addImportPattern()` - Records import usage
- `addFunctionPattern()` - Records function usage
- `addStylePattern()` - Records coding style patterns
- `save()/load()` - Persistence to `.vscode/code-whisperer-kb.json`

**Data Structure**:

```typescript
interface KnowledgeBase {
  imports: Record<string, ImportPattern>;
  functions: Record<string, FunctionPattern>;
  styles: Record<string, StylePattern>;
  metadata: ScanMetadata;
}
```

### PatternCollector (`patternCollector.ts`)

**Purpose**: Scans codebase to build pattern knowledge

**Key Features**:

- TypeScript AST parsing using `typescript` compiler API
- Configurable file inclusion/exclusion
- Progress reporting during scans
- Incremental updates on file save

**Scan Process**:

1. Find source files matching patterns
2. Parse each file into TypeScript AST
3. Visit nodes to extract patterns
4. Update knowledge base with findings

### PatternDetector (`patternDetector.ts`)

**Purpose**: Real-time analysis of code changes

**Detection Triggers**:

- Document content changes
- Active editor changes
- File open events

**Analysis Types**:

- Import statement analysis
- Function call detection
- API pattern recognition
- Error handling style detection

### SuggestionProvider (`suggestionProvider.ts`)

**Purpose**: VS Code UI integration for suggestions

**Provider Types**:

- **CodeActionProvider**: Lightbulb quick fixes
- **InlineCompletionProvider**: Ghost text suggestions
- **HoverProvider**: Detailed suggestion info

**Suggestion Flow**:

1. Receive patterns from PatternDetector
2. Convert to VS Code UI elements
3. Show appropriate UI based on context

### KnowledgeBaseWebview (`knowledgeBaseWebview.ts`)

**Purpose**: Dashboard for viewing team patterns

**Features**:

- Statistics overview
- Top patterns by category
- Export/import functionality
- Real-time updates

## 🔧 Configuration System

### Extension Settings

Defined in `package.json` under `contributes.configuration`:

```json
{
  "codeWhisperer.enabled": boolean,
  "codeWhisperer.suggestionThreshold": number,
  "codeWhisperer.autoScan": boolean,
  "codeWhisperer.scanDepth": number
}
```

### Runtime Configuration

Accessed via `vscode.workspace.getConfiguration('codeWhisperer')`:

```typescript
const config = vscode.workspace.getConfiguration("codeWhisperer");
const enabled = config.get<boolean>("enabled", true);
```

## 📊 Pattern Analysis

### Import Patterns

Tracks:

- Module source (`'axios'`, `'./utils'`)
- Import specifier (`axios`, `{ get }`)
- Import type (default vs named)
- Usage frequency

### Function Patterns

Tracks:

- Function name
- Parameter patterns
- Return type information
- Usage frequency

### Style Patterns

Tracks:

- Error handling styles (`try/catch` vs `.catch()`)
- Async patterns (`await` vs `.then()`)
- API call patterns (`fetch` vs `axios`)

## 🎯 Suggestion Algorithm

### Confidence Calculation

```typescript
const confidence = preferredPattern.count / totalPatternCount;
```

### Suggestion Criteria

1. **Frequency threshold**: Preferred pattern used significantly more
2. **Confidence threshold**: Meets minimum confidence level
3. **Context relevance**: Suggestion applies to current context
4. **User preferences**: Respects configuration settings

### Suggestion Types

- **Import suggestions**: Alternative import patterns
- **Function suggestions**: Preferred function alternatives
- **Style suggestions**: Consistent coding patterns

## 🚀 Extension Lifecycle

### Activation

1. Check for workspace
2. Initialize core components
3. Load existing knowledge base
4. Register providers and commands
5. Set up event listeners
6. Auto-scan if enabled

### Runtime

1. Listen for document changes
2. Analyze changes for patterns
3. Generate suggestions
4. Update UI providers
5. Handle user interactions

### Deactivation

1. Save knowledge base
2. Dispose providers
3. Clean up resources

## 🔍 Debugging

### Extension Host Debugging

1. Set breakpoints in source code
2. Press `F5` to launch debugger
3. Use VS Code Developer Tools (`Help > Toggle Developer Tools`)

### Logging

```typescript
console.log("Debug info"); // Shows in Extension Host console
```

### Common Issues

- **TypeScript compilation errors**: Check `tsconfig.json`
- **Provider not working**: Verify registration in `extension.ts`
- **Patterns not detected**: Check AST visitor implementation
- **Performance issues**: Profile with VS Code Performance tools

## 📦 Building and Packaging

### Development Build

```bash
npm run compile
```

### Production Build

```bash
npm run vscode:prepublish
```

### Package Extension

```bash
# Install vsce globally
npm install -g vsce

# Package extension
vsce package
```

### Publishing

```bash
# Login to marketplace
vsce login <publisher>

# Publish extension
vsce publish
```

## 🧪 Testing Strategy

### Unit Testing

- Test individual components in isolation
- Mock VS Code API dependencies
- Focus on core logic and algorithms

### Integration Tests

- Test component interactions
- Use VS Code extension test framework
- Test with real workspace scenarios

### Manual Testing Strategy

- Test in Extension Development Host
- Verify UI interactions
- Test with various project types

## 🔄 Contributing Workflow

1. **Fork** the repository
2. **Create** feature branch (`git checkout -b feature/amazing-feature`)
3. **Commit** changes (`git commit -m 'Add amazing feature'`)
4. **Push** to branch (`git push origin feature/amazing-feature`)
5. **Open** Pull Request

### Code Standards

- Use TypeScript strict mode
- Follow VS Code extension conventions
- Add JSDoc comments for public APIs
- Write tests for new functionality

### Commit Messages

Follow conventional commits:

- `feat:` New features
- `fix:` Bug fixes
- `docs:` Documentation changes
- `refactor:` Code refactoring
- `test:` Test additions/changes

## 📈 Performance Considerations

### Scanning Performance

- Limit scan depth to avoid deep recursion
- Use exclusion patterns for large directories
- Implement incremental scanning for file changes
- Show progress for long-running operations

### Memory Usage

- Clear unused pattern data periodically
- Limit pattern history size
- Use efficient data structures
- Dispose resources properly

### UI Responsiveness

- Debounce rapid text changes
- Use background processing for heavy operations
- Limit suggestion frequency
- Cache computed results

## 🛣️ Roadmap

### Short Term

- [ ] Improve pattern matching accuracy
- [ ] Add more coding style patterns
- [ ] Enhance suggestion UI
- [ ] Performance optimizations

### Medium Term

- [ ] Multi-language support
- [ ] AI-powered explanations
- [ ] Team collaboration features
- [ ] Advanced configuration options

### Long Term

- [ ] Cross-repository learning
- [ ] Project type awareness
- [ ] Machine learning improvements
- [ ] Enterprise features
