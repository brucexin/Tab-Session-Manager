#!/usr/bin/env node
const fs = require('fs');
const path = require('path');
const AdmZip = require('adm-zip');
const { spawn } = require('child_process');

function findLatestChromeZip(distDir) {
  const files = fs.readdirSync(distDir)
    .filter(f => f.startsWith('tab_session_manager-for-chrome-') && f.endsWith('.zip'))
    .map(f => ({ name: f, time: fs.statSync(path.join(distDir, f)).mtime.getTime() }))
    .sort((a, b) => b.time - a.time);
  return files.length ? files[0].name : null;
}

function extractZip(zipPath, destDir) {
  const zip = new AdmZip(zipPath);
  zip.extractAllTo(destDir, true);
}

function findChromeExecutable() {
  const envPath = process.env.CHROME_PATH;
  if (envPath && fs.existsSync(envPath)) return envPath;

  const platform = process.platform;
  if (platform === 'win32') {
    const candidates = [
      'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
      'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe'
    ];
    for (const c of candidates) if (fs.existsSync(c)) return c;
  } else if (platform === 'darwin') {
    const c = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
    if (fs.existsSync(c)) return c;
  } else {
    // linux-ish
    const candidates = ['/usr/bin/google-chrome', '/usr/bin/google-chrome-stable', '/usr/bin/chromium-browser', '/usr/bin/chromium'];
    for (const c of candidates) if (fs.existsSync(c)) return c;
  }
  return null;
}

function packExtension(chromePath, extDir, keyPath) {
  const args = [`--pack-extension=${extDir}`];
  if (keyPath) args.push(`--pack-extension-key=${keyPath}`);

  console.log('Executing:', chromePath, args.join(' '));

  const child = spawn(chromePath, args, { stdio: 'inherit' });
  child.on('exit', code => {
    if (code === 0) {
      console.log('Chrome pack exit 0 — packing probably succeeded.');
      process.exit(0);
    } else {
      console.error('Chrome exited with code', code);
      process.exit(code || 1);
    }
  });
}

async function main() {
  try {
    const repoRoot = path.resolve(__dirname, '..');
    const distDir = path.join(repoRoot, 'dist');
    if (!fs.existsSync(distDir)) {
      console.error('dist directory not found. Run `npm run build` first.');
      process.exit(1);
    }

    const zipName = findLatestChromeZip(distDir);
    if (!zipName) {
      console.error('No chrome zip found in dist. Expected file like tab_session_manager-for-chrome-<version>.zip');
      process.exit(1);
    }

    const zipPath = path.join(distDir, zipName);
    const dest = path.join(distDir, 'chrome-ext');
    if (fs.existsSync(dest)) {
      fs.rmSync(dest, { recursive: true, force: true });
    }
    fs.mkdirSync(dest, { recursive: true });

    console.log('Extracting', zipPath, 'to', dest);
    extractZip(zipPath, dest);

    const chromePath = findChromeExecutable();
    if (!chromePath) {
      console.error('Chrome executable not found. Set CHROME_PATH env var to the Chrome binary path.');
      process.exit(1);
    }

    const key = process.env.PACK_KEY;
    if (key && !fs.existsSync(key)) {
      console.error('PACK_KEY specified but file not found:', key);
      process.exit(1);
    }

    packExtension(chromePath, dest, key);
  } catch (e) {
    console.error('Error during packing:', e);
    process.exit(1);
  }
}

main();
