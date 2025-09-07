# 🔨 Building Code Whisperer Extension

This guide covers how to build, test, and package the Code Whisperer VS Code extension.

## 📋 Prerequisites

Before building the extension, ensure you have:

- **Node.js** 18+ installed
- **npm** (comes with Node.js)
- **VS Code** 1.103.0+ for testing
- **Git** for version control

## 🚀 Quick Start

### 1. Clone and Setup

```bash
# Clone the repository
git clone https://github.com/SamiurRahmanMukul/code-whisperer-extension.git
cd code-whisperer-extension

# Install dependencies
npm install
```

### 2. Build the Extension

```bash
# Compile TypeScript to JavaScript
npm run compile

# Or watch for changes during development
npm run watch
```

### 3. Test the Extension

```bash
# Open VS Code in the project directory
code .

# Press F5 to launch Extension Development Host
# This opens a new VS Code window with your extension loaded
```

## 🛠️ Available Scripts

### Development Scripts

```bash
# Compile TypeScript once
npm run compile

# Watch for changes and auto-compile
npm run watch

# Run linter
npm run lint

# Run tests
npm test

# Prepare for publishing (compile + lint + test)
npm run vscode:prepublish
```

### Build Process Details

1. **TypeScript Compilation**: Converts `.ts` files in `src/` to `.js` files in `out/`
2. **Source Maps**: Generated for debugging support
3. **Linting**: ESLint checks code quality and style
4. **Testing**: Runs unit and integration tests

## 🧪 Testing Your Extension

### Method 1: Extension Development Host (Recommended)

1. Open the project in VS Code
2. Press `F5` or go to `Run > Start Debugging`
3. A new VS Code window opens with your extension loaded
4. Open a TypeScript/JavaScript project in the new window
5. Test the extension features:
   - Run "Code Whisperer: Rescan Project" from Command Palette
   - Edit code to see suggestions
   - Check the Code Whisperer panel in the sidebar

### Method 2: Install Locally

```bash
# Package the extension
npm install -g vsce
vsce package

# Install the generated .vsix file
code --install-extension code-whisperer-0.0.1.vsix
```

## 📦 Packaging for Distribution

### Install VSCE (VS Code Extension Manager)

```bash
npm install -g vsce
```

### Package the Extension

```bash
# Create a .vsix package file
vsce package

# This creates: code-whisperer-0.0.1.vsix
```

### Publish to VS Code Marketplace

```bash
# First time: create publisher account at https://marketplace.visualstudio.com/
# Then login
vsce login <your-publisher-name>

# Publish the extension
vsce publish

# Or publish with version bump
vsce publish patch  # 0.0.1 -> 0.0.2
vsce publish minor  # 0.0.1 -> 0.1.0
vsce publish major  # 0.0.1 -> 1.0.0
```

## 🔧 Build Configuration

### TypeScript Configuration (`tsconfig.json`)

```json
{
  "compilerOptions": {
    "module": "Node16",
    "target": "ES2022",
    "outDir": "out",
    "lib": ["ES2022"],
    "sourceMap": true,
    "rootDir": "src",
    "strict": true
  },
  "include": ["src/**/*"],
  "exclude": ["node_modules", "out", "example-project", "**/*.test.ts"]
}
```

### Package.json Scripts

```json
{
  "scripts": {
    "vscode:prepublish": "npm run compile",
    "compile": "tsc -p ./",
    "watch": "tsc -watch -p ./",
    "pretest": "npm run compile && npm run lint",
    "lint": "eslint src",
    "test": "vscode-test"
  }
}
```

## 🐛 Troubleshooting Build Issues

### Common Problems and Solutions

#### TypeScript Compilation Errors

```bash
# Error: Cannot find module 'vscode'
npm install @types/vscode

# Error: Files not under rootDir
# Check tsconfig.json include/exclude patterns
```

#### Extension Not Loading

1. Check `package.json` activation events
2. Verify main entry point: `"main": "./out/extension.js"`
3. Ensure TypeScript compiled successfully
4. Check VS Code Developer Console for errors

#### Missing Dependencies

```bash
# Install missing dependencies
npm install

# Check for peer dependency issues
npm ls
```

#### Linting Errors

```bash
# Fix auto-fixable issues
npm run lint -- --fix

# Check specific files
npx eslint src/extension.ts
```

## 📁 Build Output Structure

After building, your project structure will be:

```path
code-whisperer/
├── src/                    # Source TypeScript files
├── out/                    # Compiled JavaScript files
│   ├── extension.js        # Main extension entry
│   ├── knowledgeBase.js    # Compiled modules
│   └── *.js.map           # Source maps
├── node_modules/          # Dependencies
├── package.json           # Extension manifest
└── *.vsix                # Packaged extension (after vsce package)
```

## 🚀 Deployment Options

### 1. VS Code Marketplace (Public)

- Reach millions of developers
- Automatic updates
- Built-in discovery
- Requires publisher account

### 2. Private Distribution

```bash
# Share .vsix file directly
vsce package
# Send code-whisperer-0.0.1.vsix to users
```

### 3. Enterprise/Internal

- Host on internal marketplace
- Use VS Code Server
- Deploy via configuration management

## 🔄 Continuous Integration

### GitHub Actions Example

```yaml
name: Build and Test

on: [push, pull_request]

jobs:
  build:
    runs-on: ubuntu-latest

    steps:
      - uses: actions/checkout@v3

      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: "18"

      - name: Install dependencies
        run: npm ci

      - name: Compile
        run: npm run compile

      - name: Lint
        run: npm run lint

      - name: Test
        run: npm test

      - name: Package
        run: |
          npm install -g vsce
          vsce package
```

## 📊 Performance Optimization

### Build Performance

```bash
# Use TypeScript incremental compilation
# Add to tsconfig.json:
{
  "compilerOptions": {
    "incremental": true,
    "tsBuildInfoFile": ".tsbuildinfo"
  }
}
```

### Extension Performance

- Lazy load heavy modules
- Use activation events wisely
- Minimize startup time
- Profile with VS Code Performance tools

## 🎯 Best Practices

### Before Building

1. ✅ Run tests: `npm test`
2. ✅ Check linting: `npm run lint`
3. ✅ Test in Extension Development Host
4. ✅ Update version in `package.json`
5. ✅ Update `CHANGELOG.md`

### Version Management

```bash
# Update version
npm version patch  # 0.0.1 -> 0.0.2
npm version minor  # 0.0.1 -> 0.1.0
npm version major  # 0.0.1 -> 1.0.0

# Then build and publish
npm run vscode:prepublish
vsce publish
```

### Quality Checks

```bash
# Full quality check pipeline
npm run lint
npm test
npm run compile
vsce package --allow-star-activation
```

## 🆘 Getting Help

If you encounter build issues:

1. **Check the logs**: Look for specific error messages
2. **Clean build**: Delete `out/` and `node_modules/`, then rebuild
3. **Update dependencies**: `npm update`
4. **VS Code docs**: [Extension Development Guide](https://code.visualstudio.com/api)
5. **Community**: [VS Code Extension Development Discord](https://aka.ms/vscode-dev-community)

---

Happy Building! 🚀
