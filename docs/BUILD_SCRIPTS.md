# 🔨 Build Scripts for Code Whisperer Extension

This document explains the various ways to build the Code Whisperer VS Code extension.

## 🚀 Quick Build Commands

### Method 1: Using Build Scripts (Recommended)

```bash
# Linux/macOS
./build.sh

# Windows
build.bat

# Cross-platform via npm
npm run build
```

### Method 2: Using npm Scripts

```bash
# Full build with all checks
npm run build

# Clean build (removes previous build files)
npm run build:clean

# Fast build (skips tests)
npm run build:fast

# Just package (assumes already compiled)
npm run package
```

### Method 3: Manual Steps

```bash
# Step by step
npm install
npm run lint
npm run compile
npm test
vsce package
```

## 📋 Build Script Options

Both `build.sh` and `build.bat` support the following options:

| Option           | Description                          |
| ---------------- | ------------------------------------ |
| `--clean`        | Clean previous build before starting |
| `--skip-tests`   | Skip running tests                   |
| `--skip-lint`    | Skip linting                         |
| `--install-only` | Only install dependencies            |
| `--help`, `-h`   | Show help message                    |

### Examples

```bash
# Clean build
./build.sh --clean

# Fast build without tests
./build.sh --skip-tests

# Build without linting (not recommended)
./build.sh --skip-lint

# Just install dependencies
./build.sh --install-only

# Multiple options
./build.sh --clean --skip-tests
```

## 🎯 What Each Build Does

### Full Build Process

1. **Prerequisites Check** - Verifies Node.js and npm are installed
2. **Dependency Installation** - Runs `npm install` if needed
3. **Linting** - Runs ESLint to check code quality
4. **TypeScript Compilation** - Compiles `.ts` files to `.js`
5. **Testing** - Runs unit tests (if configured)
6. **Packaging** - Creates `.vsix` file using vsce

### Build Output

After a successful build, you'll have:

- `out/` directory with compiled JavaScript files
- `code-whisperer-0.0.1.vsix` package file (ready to install)

## 🔧 Build Script Features

### Cross-Platform Support

- Linux/macOS: Use `build.sh` (bash script)
- Windows: Use `build.bat` (batch script)
- Any Platform: Use `npm run build` (Node.js wrapper)

### Colored Output

The build scripts provide colored console output:

- 🔵 Blue: Information messages
- 🟢 Green: Success messages
- 🟡 Yellow: Warning messages
- 🔴 Red: Error messages

### Error Handling

- Scripts exit immediately on any error
- Clear error messages help identify issues
- Return appropriate exit codes for CI/CD

### Smart Dependency Management

- Only installs dependencies if `node_modules` doesn't exist
- Checks for required tools (Node.js, npm, vsce)
- Auto-installs vsce if not present

## 🚀 Development Workflow

### During Development

```bash
# Watch mode for continuous compilation
npm run watch

# Quick build for testing
npm run build:fast

# Full build before committing
npm run build:clean
```

### Before Release

```bash
# Complete build with all checks
./build.sh --clean

# Verify the package
code --install-extension code-whisperer-0.0.1.vsix
```

## 🐛 Troubleshooting

### Common Issues

#### Permission Denied (Linux/macOS)

```bash
chmod +x build.sh
```

#### Node.js Version Error

```bash
# Check version
node --version

# Should be 18.0.0 or higher
# Update Node.js if needed
```

#### vsce Not Found

```bash
# Install globally
npm install -g vsce

# Or let the build script install it automatically
```

#### TypeScript Compilation Errors

```bash
# Check TypeScript configuration
cat tsconfig.json

# Clean and rebuild
rm -rf out node_modules
npm install
npm run compile
```

### Build Script Debug Mode

Add debug output to build scripts:

```bash
# Linux/macOS - add to build.sh
set -x  # Enable debug mode

# Windows - add to build.bat
echo on  # Enable command echoing
```

## 📊 Build Performance

### Typical Build Times

- Clean Build: 30-60 seconds
- Incremental Build: 10-20 seconds
- Fast Build (no tests): 15-30 seconds

### Optimization Tips

1. **Use incremental builds** during development
2. **Skip tests** for quick iterations (`--skip-tests`)
3. **Use watch mode** for continuous development (`npm run watch`)
4. **Clean build** only when necessary

## 🔄 CI/CD Integration

### GitHub Actions

```yaml
- name: Build Extension
  run: ./build.sh --skip-tests

- name: Upload Artifact
  uses: actions/upload-artifact@v3
  with:
    name: extension-package
    path: "*.vsix"
```

### Jenkins

```groovy
stage('Build') {
    steps {
        sh './build.sh --clean'
        archiveArtifacts artifacts: '*.vsix', fingerprint: true
    }
}
```

### Azure DevOps

```yaml
- script: |
    chmod +x build.sh
    ./build.sh --clean
  displayName: "Build Extension"

- task: PublishBuildArtifacts@1
  inputs:
    pathToPublish: "*.vsix"
    artifactName: "extension"
```

## 📈 Build Metrics

The build scripts provide metrics:

- Build time: Total time taken
- Package size: Size of generated `.vsix` file
- File count: Number of files included in package
- Success/failure status: Clear indication of build result

---

Choose the build method that works best for your workflow! 🚀
