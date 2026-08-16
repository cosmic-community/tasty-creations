const fs = require('fs');
const path = require('path');

const SCRIPT_TAG = '<script src="/dashboard-console-capture.js"></script>';
const SOURCE_SCRIPT = path.join(__dirname, '..', 'public', 'dashboard-console-capture.js');

function findHtmlFiles(dir, fileList = []) {
  const files = fs.readdirSync(dir);
  files.forEach((file) => {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);
    if (stat.isDirectory()) {
      findHtmlFiles(filePath, fileList);
    } else if (file.endsWith('.html')) {
      fileList.push(filePath);
    }
  });
  return fileList;
}

function injectScript(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');
  if (content.includes('dashboard-console-capture.js')) {
    return;
  }
  if (content.includes('</head>')) {
    content = content.replace('</head>', `  ${SCRIPT_TAG}\n</head>`);
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`Injected console capture script into ${filePath}`);
  }
}

function run() {
  if (!fs.existsSync(SOURCE_SCRIPT)) {
    console.warn('Console capture script not found, skipping injection.');
    return;
  }

  const buildDirs = ['.next', 'out', 'build', 'dist'];
  buildDirs.forEach((dir) => {
    const fullPath = path.join(__dirname, '..', dir);
    if (fs.existsSync(fullPath)) {
      const htmlFiles = findHtmlFiles(fullPath);
      htmlFiles.forEach(injectScript);
    }
  });
}

run();