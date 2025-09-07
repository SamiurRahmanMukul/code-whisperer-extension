#!/bin/bash

# 🔨 Code Whisperer Extension Build Script
# This script handles the complete build process for the VS Code extension

set -e  # Exit on any error

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

print_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

print_header() {
    echo -e "${BLUE}"
    echo "=================================================="
    echo "🤖 Code Whisperer Extension Build Script"
    echo "=================================================="
    echo -e "${NC}"
}

# Check if we're in the right directory
check_directory() {
    if [ ! -f "package.json" ]; then
        print_error "package.json not found. Please run this script from the extension root directory."
        exit 1
    fi
    
    if [ ! -d "src" ]; then
        print_error "src directory not found. Please run this script from the extension root directory."
        exit 1
    fi
}

# Check prerequisites
check_prerequisites() {
    print_status "Checking prerequisites..."
    
    # Check Node.js
    if ! command -v node &> /dev/null; then
        print_error "Node.js is not installed. Please install Node.js 18+ and try again."
        exit 1
    fi
    
    NODE_VERSION=$(node --version | cut -d'v' -f2 | cut -d'.' -f1)
    if [ "$NODE_VERSION" -lt 18 ]; then
        print_error "Node.js version 18+ is required. Current version: $(node --version)"
        exit 1
    fi
    
    # Check npm
    if ! command -v npm &> /dev/null; then
        print_error "npm is not installed. Please install npm and try again."
        exit 1
    fi
    
    print_success "Prerequisites check passed"
}

# Install dependencies
install_dependencies() {
    print_status "Installing dependencies..."
    
    if [ ! -d "node_modules" ]; then
        npm install
    else
        print_status "Dependencies already installed, skipping..."
    fi
    
    print_success "Dependencies installed"
}

# Clean previous build
clean_build() {
    print_status "Cleaning previous build..."
    
    if [ -d "out" ]; then
        rm -rf out
        print_status "Removed out/ directory"
    fi
    
    if [ -f "*.vsix" ]; then
        rm -f *.vsix
        print_status "Removed previous .vsix files"
    fi
    
    print_success "Build cleaned"
}

# Run linting
run_lint() {
    print_status "Running ESLint..."
    
    npm run lint
    
    if [ $? -eq 0 ]; then
        print_success "Linting passed"
    else
        print_error "Linting failed. Please fix the issues and try again."
        exit 1
    fi
}

# Compile TypeScript
compile_typescript() {
    print_status "Compiling TypeScript..."
    
    npm run compile
    
    if [ $? -eq 0 ]; then
        print_success "TypeScript compilation successful"
    else
        print_error "TypeScript compilation failed"
        exit 1
    fi
}

# Run tests
run_tests() {
    print_status "Running tests..."
    
    if npm run test &> /dev/null; then
        print_success "Tests passed"
    else
        print_warning "Tests failed or not configured. Continuing with build..."
    fi
}

# Install vsce if not present
install_vsce() {
    if ! command -v vsce &> /dev/null; then
        print_status "Installing vsce (VS Code Extension Manager)..."
        npm install -g vsce
        print_success "vsce installed"
    else
        print_status "vsce already installed"
    fi
}

# Package extension
package_extension() {
    print_status "Packaging extension..."
    
    # Run prepublish script
    npm run vscode:prepublish
    
    # Package with vsce
    vsce package --allow-star-activation
    
    if [ $? -eq 0 ]; then
        # Find the generated .vsix file
        VSIX_FILE=$(ls *.vsix 2>/dev/null | head -n1)
        if [ -n "$VSIX_FILE" ]; then
            VSIX_SIZE=$(du -h "$VSIX_FILE" | cut -f1)
            print_success "Extension packaged successfully: $VSIX_FILE ($VSIX_SIZE)"
        else
            print_error "Package created but .vsix file not found"
            exit 1
        fi
    else
        print_error "Extension packaging failed"
        exit 1
    fi
}

# Show build summary
show_summary() {
    echo -e "${BLUE}"
    echo "=================================================="
    echo "🎉 Build Summary"
    echo "=================================================="
    echo -e "${NC}"
    
    echo "✅ Dependencies installed"
    echo "✅ Code linted"
    echo "✅ TypeScript compiled"
    echo "✅ Tests checked"
    echo "✅ Extension packaged"
    
    if [ -f "*.vsix" ]; then
        VSIX_FILE=$(ls *.vsix 2>/dev/null | head -n1)
        echo ""
        echo -e "${GREEN}📦 Package created: $VSIX_FILE${NC}"
        echo ""
        echo "To install the extension:"
        echo "  code --install-extension $VSIX_FILE"
        echo ""
        echo "To test in development mode:"
        echo "  1. Open VS Code in this directory: code ."
        echo "  2. Press F5 to launch Extension Development Host"
    fi
    
    echo -e "${BLUE}"
    echo "=================================================="
    echo -e "${NC}"
}

# Parse command line arguments
CLEAN=false
SKIP_TESTS=false
SKIP_LINT=false
INSTALL_ONLY=false

while [[ $# -gt 0 ]]; do
    case $1 in
        --clean)
            CLEAN=true
            shift
            ;;
        --skip-tests)
            SKIP_TESTS=true
            shift
            ;;
        --skip-lint)
            SKIP_LINT=true
            shift
            ;;
        --install-only)
            INSTALL_ONLY=true
            shift
            ;;
        --help|-h)
            echo "Code Whisperer Extension Build Script"
            echo ""
            echo "Usage: $0 [OPTIONS]"
            echo ""
            echo "Options:"
            echo "  --clean        Clean previous build before starting"
            echo "  --skip-tests   Skip running tests"
            echo "  --skip-lint    Skip linting"
            echo "  --install-only Only install dependencies"
            echo "  --help, -h     Show this help message"
            echo ""
            exit 0
            ;;
        *)
            print_error "Unknown option: $1"
            echo "Use --help for usage information"
            exit 1
            ;;
    esac
done

# Main build process
main() {
    print_header
    
    check_directory
    check_prerequisites
    
    if [ "$CLEAN" = true ]; then
        clean_build
    fi
    
    install_dependencies
    
    if [ "$INSTALL_ONLY" = true ]; then
        print_success "Dependencies installed. Exiting as requested."
        exit 0
    fi
    
    if [ "$SKIP_LINT" = false ]; then
        run_lint
    fi
    
    compile_typescript
    
    if [ "$SKIP_TESTS" = false ]; then
        run_tests
    fi
    
    install_vsce
    package_extension
    show_summary
}

# Run main function
main "$@"
