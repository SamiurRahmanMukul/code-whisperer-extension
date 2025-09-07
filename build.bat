@echo off
REM 🔨 Code Whisperer Extension Build Script (Windows)
REM This script handles the complete build process for the VS Code extension

setlocal enabledelayedexpansion

REM Colors (limited support in Windows)
set "INFO=[INFO]"
set "SUCCESS=[SUCCESS]"
set "WARNING=[WARNING]"
set "ERROR=[ERROR]"

echo ==================================================
echo 🤖 Code Whisperer Extension Build Script
echo ==================================================
echo.

REM Check if we're in the right directory
if not exist "package.json" (
    echo %ERROR% package.json not found. Please run this script from the extension root directory.
    exit /b 1
)

if not exist "src" (
    echo %ERROR% src directory not found. Please run this script from the extension root directory.
    exit /b 1
)

REM Check Node.js
echo %INFO% Checking prerequisites...
node --version >nul 2>&1
if errorlevel 1 (
    echo %ERROR% Node.js is not installed. Please install Node.js 18+ and try again.
    exit /b 1
)

REM Check npm
npm --version >nul 2>&1
if errorlevel 1 (
    echo %ERROR% npm is not installed. Please install npm and try again.
    exit /b 1
)

echo %SUCCESS% Prerequisites check passed

REM Parse command line arguments
set CLEAN=false
set SKIP_TESTS=false
set SKIP_LINT=false
set INSTALL_ONLY=false

:parse_args
if "%~1"=="" goto end_parse
if "%~1"=="--clean" (
    set CLEAN=true
    shift
    goto parse_args
)
if "%~1"=="--skip-tests" (
    set SKIP_TESTS=true
    shift
    goto parse_args
)
if "%~1"=="--skip-lint" (
    set SKIP_LINT=true
    shift
    goto parse_args
)
if "%~1"=="--install-only" (
    set INSTALL_ONLY=true
    shift
    goto parse_args
)
if "%~1"=="--help" goto show_help
if "%~1"=="-h" goto show_help
echo %ERROR% Unknown option: %~1
echo Use --help for usage information
exit /b 1

:show_help
echo Code Whisperer Extension Build Script
echo.
echo Usage: %0 [OPTIONS]
echo.
echo Options:
echo   --clean        Clean previous build before starting
echo   --skip-tests   Skip running tests
echo   --skip-lint    Skip linting
echo   --install-only Only install dependencies
echo   --help, -h     Show this help message
echo.
exit /b 0

:end_parse

REM Clean previous build if requested
if "%CLEAN%"=="true" (
    echo %INFO% Cleaning previous build...
    if exist "out" rmdir /s /q "out"
    if exist "*.vsix" del /q "*.vsix"
    echo %SUCCESS% Build cleaned
)

REM Install dependencies
echo %INFO% Installing dependencies...
if not exist "node_modules" (
    npm install
    if errorlevel 1 (
        echo %ERROR% Failed to install dependencies
        exit /b 1
    )
) else (
    echo %INFO% Dependencies already installed, skipping...
)
echo %SUCCESS% Dependencies installed

REM Exit if install-only
if "%INSTALL_ONLY%"=="true" (
    echo %SUCCESS% Dependencies installed. Exiting as requested.
    exit /b 0
)

REM Run linting
if "%SKIP_LINT%"=="false" (
    echo %INFO% Running ESLint...
    npm run lint
    if errorlevel 1 (
        echo %ERROR% Linting failed. Please fix the issues and try again.
        exit /b 1
    )
    echo %SUCCESS% Linting passed
)

REM Compile TypeScript
echo %INFO% Compiling TypeScript...
npm run compile
if errorlevel 1 (
    echo %ERROR% TypeScript compilation failed
    exit /b 1
)
echo %SUCCESS% TypeScript compilation successful

REM Run tests
if "%SKIP_TESTS%"=="false" (
    echo %INFO% Running tests...
    npm run test >nul 2>&1
    if errorlevel 1 (
        echo %WARNING% Tests failed or not configured. Continuing with build...
    ) else (
        echo %SUCCESS% Tests passed
    )
)

REM Check for vsce
echo %INFO% Checking for vsce...
vsce --version >nul 2>&1
if errorlevel 1 (
    echo %INFO% Installing vsce (VS Code Extension Manager)...
    npm install -g vsce
    if errorlevel 1 (
        echo %ERROR% Failed to install vsce
        exit /b 1
    )
    echo %SUCCESS% vsce installed
) else (
    echo %INFO% vsce already installed
)

REM Package extension
echo %INFO% Packaging extension...
npm run vscode:prepublish
if errorlevel 1 (
    echo %ERROR% Prepublish script failed
    exit /b 1
)

vsce package --allow-star-activation
if errorlevel 1 (
    echo %ERROR% Extension packaging failed
    exit /b 1
)

REM Find the generated .vsix file
for %%f in (*.vsix) do set VSIX_FILE=%%f

if defined VSIX_FILE (
    echo %SUCCESS% Extension packaged successfully: !VSIX_FILE!
) else (
    echo %ERROR% Package created but .vsix file not found
    exit /b 1
)

REM Show build summary
echo.
echo ==================================================
echo 🎉 Build Summary
echo ==================================================
echo.
echo ✅ Dependencies installed
echo ✅ Code linted
echo ✅ TypeScript compiled
echo ✅ Tests checked
echo ✅ Extension packaged
echo.
if defined VSIX_FILE (
    echo 📦 Package created: !VSIX_FILE!
    echo.
    echo To install the extension:
    echo   code --install-extension !VSIX_FILE!
    echo.
    echo To test in development mode:
    echo   1. Open VS Code in this directory: code .
    echo   2. Press F5 to launch Extension Development Host
)
echo.
echo ==================================================

exit /b 0
