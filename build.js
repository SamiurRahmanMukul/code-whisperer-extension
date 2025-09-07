#!/usr/bin/env node

/**
 * 🔨 Code Whisperer Extension Build Script (Node.js)
 * Cross-platform build script that works on Windows, macOS, and Linux
 */

const { spawn } = require("child_process");
const path = require("path");
const fs = require("fs");

// Determine which build script to use
const isWindows = process.platform === "win32";
const buildScript = isWindows ? "build.bat" : "./build.sh";

// Check if build script exists
if (!fs.existsSync(buildScript)) {
  console.error(`❌ Build script not found: ${buildScript}`);
  process.exit(1);
}

// Make sure shell script is executable on Unix systems
if (!isWindows) {
  try {
    fs.chmodSync("./build.sh", "755");
  } catch (error) {
    // Ignore chmod errors
  }
}

// Get command line arguments (skip 'node' and 'build.js')
const args = process.argv.slice(2);

console.log(`🚀 Running build script: ${buildScript} ${args.join(" ")}`);

// Spawn the appropriate build script
const child = spawn(buildScript, args, {
  stdio: "inherit",
  shell: isWindows,
});

// Handle process exit
child.on("exit", (code) => {
  process.exit(code);
});

// Handle errors
child.on("error", (error) => {
  console.error(`❌ Failed to start build script: ${error.message}`);
  process.exit(1);
});
