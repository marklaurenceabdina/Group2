#!/usr/bin/env node
const { spawnSync, spawn } = require('child_process');

const PORT = process.env.PORT || 8080;

function killPort(port) {
    try {
        spawnSync('npx', ['kill-port', String(port)], { stdio: 'inherit', shell: true });
    } catch (e) {
        // ignore
    }
}

killPort(PORT);

const proc = spawn('npx', ['vite'], { stdio: 'inherit', shell: true });
proc.on('exit', (code) => process.exit(code));
proc.on('error', (err) => {
    console.error('Failed to start dev server:', err);
    process.exit(1);
});
