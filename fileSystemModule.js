const fs = require('fs');
const path = require('path');

const PROJECT_ROOT = __dirname;

const SERVICE_NAMES = new Set([
  'node_modules',
  '.git',
  '.gitignore',
  '.env',
  '.env.development',
  '.env.production',
  '.env.domain',
  'package.json',
  'package-lock.json',
]);

function isService(name) {
  return SERVICE_NAMES.has(name);
}


function writeSync(file, data) {
  fs.writeFileSync(file, data, 'utf8');
}

function readSync(file) {
  return fs.readFileSync(file, 'utf8');
}

function replaceSync(file, data) {
  fs.writeFileSync(file, data, 'utf8');
}

function clearSync(file) {
  fs.writeFileSync(file, '', 'utf8');
}

function cleanNoiseSync(file) {
  const content = fs.readFileSync(file, 'utf8');
  const cleaned = content
    .replace(/\d/g, '')      // убрать все цифры
    .toLowerCase();         
  fs.writeFileSync(file, cleaned, 'utf8');
  return cleaned;
}

function copyFileSync(src, dest) {
  fs.copyFileSync(src, dest);
}

function createDirSync(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function removeDirSync(dir) {
  fs.rmSync(dir, { recursive: true, force: true });
}

function listAllFilesSync() {
  const result = [];

  function walk(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (isService(entry.name)) continue;
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else result.push(full);
    }
  }

  walk(PROJECT_ROOT);
  return result;
}

function clearProjectSync() {
  for (const entry of fs.readdirSync(PROJECT_ROOT, { withFileTypes: true })) {
    if (isService(entry.name)) continue;
    const full = path.join(PROJECT_ROOT, entry.name);
    fs.rmSync(full, { recursive: true, force: true });
  }
}


const fsp = fs.promises;

async function writeAsync(file, data) {
  await fsp.writeFile(file, data, 'utf8');
}

async function readAsync(file) {
  return fsp.readFile(file, 'utf8');
}

async function replaceAsync(file, data) {
  await fsp.writeFile(file, data, 'utf8');
}

async function clearAsync(file) {
  await fsp.writeFile(file, '', 'utf8');
}

async function cleanNoiseAsync(file) {
  const content = await fsp.readFile(file, 'utf8');
  const cleaned = content.replace(/\d/g, '').toLowerCase();
  await fsp.writeFile(file, cleaned, 'utf8');
  return cleaned;
}

async function copyFileAsync(src, dest) {
  await fsp.copyFile(src, dest);
}

async function createDirAsync(dir) {
  await fsp.mkdir(dir, { recursive: true });
}

async function removeDirAsync(dir) {
  await fsp.rm(dir, { recursive: true, force: true });
}

async function listAllFilesAsync() {
  const result = [];

  async function walk(dir) {
    const entries = await fsp.readdir(dir, { withFileTypes: true });
    for (const entry of entries) {
      if (isService(entry.name)) continue;
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) await walk(full);
      else result.push(full);
    }
  }

  await walk(PROJECT_ROOT);
  return result;
}

async function clearProjectAsync() {
  const entries = await fsp.readdir(PROJECT_ROOT, { withFileTypes: true });
  for (const entry of entries) {
    if (isService(entry.name)) continue;
    const full = path.join(PROJECT_ROOT, entry.name);
    await fsp.rm(full, { recursive: true, force: true });
  }
}


module.exports = {
  // sync
  writeSync, readSync, replaceSync, clearSync, cleanNoiseSync,
  copyFileSync, createDirSync, removeDirSync, listAllFilesSync, clearProjectSync,
  // async
  writeAsync, readAsync, replaceAsync, clearAsync, cleanNoiseAsync,
  copyFileAsync, createDirAsync, removeDirAsync, listAllFilesAsync, clearProjectAsync,
  // util
  PROJECT_ROOT,
};


if (require.main === module) {
  const testDir = path.join(PROJECT_ROOT, 'tests');
  const testFile = path.join(testDir, 'test.txt');

  console.time('sync');
  createDirSync(testDir);
  writeSync(testFile, 'Hello 123 World ABC!');
  console.log('SYNC read:', readSync(testFile));
  replaceSync(testFile, 'Replaced 456 XYZ');
  console.log('SYNC after replace:', readSync(testFile));
  copyFileSync(testFile, path.join(testDir, 'copy.txt'));
  cleanNoiseSync(testFile);
  console.log('SYNC after clean:', readSync(testFile));
  clearSync(testFile);
  console.log('SYNC after clear:', JSON.stringify(readSync(testFile)));
  console.timeEnd('sync');

  console.time('async');
  (async () => {
    await writeAsync(testFile, 'Async 789 Hello ABC');
    console.log('ASYNC read:', await readAsync(testFile));
    await replaceAsync(testFile, 'Async replaced 000 QWE');
    console.log('ASYNC after replace:', await readAsync(testFile));
    await copyFileAsync(testFile, path.join(testDir, 'copyAsync.txt'));
    await cleanNoiseAsync(testFile);
    console.log('ASYNC after clean:', await readAsync(testFile));
    await clearAsync(testFile);
    console.log('ASYNC after clear:', JSON.stringify(await readAsync(testFile)));

    console.log('Список всех файлов (async):');
    console.log(await listAllFilesAsync());

    console.timeEnd('async');
  })();
}