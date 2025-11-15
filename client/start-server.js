#!/usr/bin/env node
// Wrapper script to start React with localStorage polyfill
// This MUST load the polyfill before ANY webpack code runs

const { spawn } = require('child_process');
const path = require('path');
const os = require('os');
const fs = require('fs');

// Create a temp file for localStorage if Node.js requires it
const tempDir = path.join(os.tmpdir(), 'sbt-tools-localstorage');
if (!fs.existsSync(tempDir)) {
  fs.mkdirSync(tempDir, { recursive: true });
}
const localStorageFile = path.join(tempDir, 'localstorage.json');

// Ensure the file exists
if (!fs.existsSync(localStorageFile)) {
  fs.writeFileSync(localStorageFile, '{}');
}

// Start react-scripts with the localStorage file flag AND preload polyfill
const reactScripts = path.join(__dirname, 'node_modules', '.bin', 'react-scripts');
const args = process.argv.slice(2);

// Build NODE_OPTIONS with both the flag and the require
const nodeOptions = `--localstorage-file=${localStorageFile} -r ${path.join(__dirname, 'setup-env.js')}`;

const child = spawn('node', [
  '--localstorage-file', localStorageFile,
  '-r', path.join(__dirname, 'setup-env.js'),
  reactScripts,
  ...args
], {
  stdio: 'inherit',
  cwd: __dirname,
  env: {
    ...process.env,
    NODE_OPTIONS: nodeOptions
  }
});

child.on('exit', (code) => {
  process.exit(code || 0);
});
