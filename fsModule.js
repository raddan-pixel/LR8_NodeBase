const fs = require('fs');
const path = require('path');

const PROJECT_ROOT = path.resolve(__dirname, '..');

function resolvePath(relativePath) {
  return path.isAbsolute(relativePath)
    ? relativePath
    : path.join(PROJECT_ROOT, relativePath);
}

function createDir(dir) {
  fs.mkdirSync(resolvePath(dir), { recursive: true });
}

function writeFile(file, data) {
  fs.writeFileSync(resolvePath(file), data, 'utf8');
}

function readFile(file) {
  return fs.readFileSync(resolvePath(file), 'utf8');
}

function copyFile(src, dest) {
  fs.copyFileSync(resolvePath(src), resolvePath(dest));
}

function removeDir(dir) {
  fs.rmSync(resolvePath(dir), { recursive: true, force: true });
}

module.exports = {
  createDir,
  writeFile,
  readFile,
  copyFile,
  removeDir,
  PROJECT_ROOT,
};