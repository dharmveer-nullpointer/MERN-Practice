/**
 * ============================================================================
 * NODE.JS FILE SYSTEM & PATH - QUICK REFERENCE CHEATSHEET
 * ============================================================================
 * 
 * Quick lookup guide for common file operations
 * Keep this handy while coding!
 * ============================================================================
 */

// ============================================================================
// IMPORT STATEMENTS
// ============================================================================

// For Callbacks (CommonJS):
const fs = require('fs');
const path = require('path');

// For Promises (ES Modules):
import fs from 'fs/promises';
import path from 'path';

// ============================================================================
// FILE OPERATIONS - QUICK REFERENCE
// ============================================================================

/* 
┌─────────────────────────────────────────────────────────────────┐
│                    READ FILE                                    │
├─────────────────┬───────────────────────────────────────────────┤
│ Sync            │ const data = fs.readFileSync('file.txt', 'utf8') │
│ Callback        │ fs.readFile('file.txt', 'utf8', (err, data)=>{}) │
│ Promise         │ const data = await fs.readFile('file.txt', 'utf8') │
└─────────────────┴───────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│                    WRITE FILE                                   │
├─────────────────┬───────────────────────────────────────────────┤
│ Sync            │ fs.writeFileSync('file.txt', 'content')      │
│ Callback        │ fs.writeFile('file.txt', 'content', (err)=>{}) │
│ Promise         │ await fs.writeFile('file.txt', 'content')    │
└─────────────────┴───────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│                   APPEND FILE                                   │
├─────────────────┬───────────────────────────────────────────────┤
│ Sync            │ fs.appendFileSync('file.txt', 'more content') │
│ Callback        │ fs.appendFile('file.txt', 'more', (err)=>{}) │
│ Promise         │ await fs.appendFile('file.txt', 'more')      │
└─────────────────┴───────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│                   DELETE FILE                                   │
├─────────────────┬───────────────────────────────────────────────┤
│ Sync            │ fs.unlinkSync('file.txt')                    │
│ Callback        │ fs.unlink('file.txt', (err)=>{})             │
│ Promise         │ await fs.unlink('file.txt')                  │
└─────────────────┴───────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│                   RENAME/MOVE FILE                              │
├─────────────────┬───────────────────────────────────────────────┤
│ Sync            │ fs.renameSync('old.txt', 'new.txt')          │
│ Callback        │ fs.rename('old.txt', 'new.txt', (err)=>{})   │
│ Promise         │ await fs.rename('old.txt', 'new.txt')        │
└─────────────────┴───────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│                    COPY FILE                                    │
├─────────────────┬───────────────────────────────────────────────┤
│ Sync            │ fs.copyFileSync('src.txt', 'dest.txt')       │
│ Callback        │ fs.copyFile('src.txt', 'dest.txt', (err)=>{}) │
│ Promise         │ await fs.copyFile('src.txt', 'dest.txt')    │
└─────────────────┴───────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│                   FILE EXISTS?                                  │
├─────────────────┬───────────────────────────────────────────────┤
│ Sync            │ fs.existsSync('file.txt')  // returns boolean │
│ Callback        │ fs.access('file.txt', (err)=>{ !err })       │
│ Promise         │ try { await fs.access('file.txt'); true }   │
│                 │ catch { false }                              │
└─────────────────┴───────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│                   FILE STATS                                    │
├─────────────────┬───────────────────────────────────────────────┤
│ Sync            │ const stats = fs.statSync('file.txt')        │
│ Callback        │ fs.stat('file.txt', (err, stats)=>{})        │
│ Promise         │ const stats = await fs.stat('file.txt')      │
│                 │                                              │
│ Properties:     │ stats.size (bytes)                           │
│                 │ stats.isFile() / stats.isDirectory()         │
│                 │ stats.birthtime (created)                    │
│                 │ stats.mtime (modified)                       │
└─────────────────┴───────────────────────────────────────────────┘
*/

// ============================================================================
// DIRECTORY OPERATIONS - QUICK REFERENCE
// ============================================================================

/* 
┌─────────────────────────────────────────────────────────────────┐
│                  CREATE DIRECTORY                               │
├─────────────────┬───────────────────────────────────────────────┤
│ Sync            │ fs.mkdirSync('folder', {recursive: true})    │
│ Callback        │ fs.mkdir('folder', {recursive: true}, (e)=>{}) │
│ Promise         │ await fs.mkdir('folder', {recursive: true})  │
│                 │ // recursive: true creates parent folders    │
└─────────────────┴───────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│                  READ DIRECTORY                                 │
├─────────────────┬───────────────────────────────────────────────┤
│ Sync            │ const files = fs.readdirSync('folder')       │
│ Callback        │ fs.readdir('folder', (err, files)=>{})       │
│ Promise         │ const files = await fs.readdir('folder')     │
│                 │                                              │
│ With details:   │ fs.readdir('folder', {withFileTypes: true})  │
│                 │ // Returns Dirent objects with .isFile()     │
└─────────────────┴───────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│                 DELETE DIRECTORY                                │
├─────────────────┬───────────────────────────────────────────────┤
│ Sync            │ fs.rmdirSync('folder')  // must be empty     │
│ Callback        │ fs.rmdir('folder', (err)=>{})                │
│ Promise         │ await fs.rmdir('folder')                     │
│                 │                                              │
│ Recursive:      │ fs.rmSync('folder', {recursive: true})       │
│                 │ // Deletes folder and all contents          │
└─────────────────┴───────────────────────────────────────────────┘
*/

// ============================================================================
// PATH MODULE - QUICK REFERENCE
// ============================================================================

/* 
┌─────────────────────────────────────────────────────────────────┐
│                    PATH METHODS                                 │
├─────────────────────────────────────────────────────────────────┤
│ path.join()     │ Join path segments: path.join('a','b','c')  │
│                 │ → 'a/b/c' or 'a\b\c' (OS-specific)          │
├─────────────────┼───────────────────────────────────────────────┤
│ path.resolve()  │ Get absolute path: path.resolve('file.txt') │
│                 │ → '/home/user/project/file.txt'             │
├─────────────────┼───────────────────────────────────────────────┤
│ path.basename() │ Get filename: path.basename('/a/b/file.txt')│
│                 │ → 'file.txt'                                 │
├─────────────────┼───────────────────────────────────────────────┤
│ path.dirname()  │ Get directory: path.dirname('/a/b/file.txt')│
│                 │ → '/a/b'                                     │
├─────────────────┼───────────────────────────────────────────────┤
│ path.extname()  │ Get extension: path.extname('file.txt')     │
│                 │ → '.txt'                                     │
├─────────────────┼───────────────────────────────────────────────┤
│ path.parse()    │ Parse path into object:                     │
│                 │ {root, dir, base, name, ext}                │
├─────────────────┼───────────────────────────────────────────────┤
│ path.normalize()│ Clean path: path.normalize('a//b/../c')     │
│                 │ → 'a/c'                                      │
├─────────────────┼───────────────────────────────────────────────┤
│ path.isAbsolute()│ Check if absolute: path.isAbsolute('/a/b') │
│                 │ → true                                       │
├─────────────────┼───────────────────────────────────────────────┤
│ path.relative() │ Get relative path between two paths         │
├─────────────────┼───────────────────────────────────────────────┤
│ path.sep        │ Path separator: '\' on Windows, '/' on Unix │
├─────────────────┼───────────────────────────────────────────────┤
│ path.delimiter  │ Path delimiter: ';' on Windows, ':' on Unix │
└─────────────────┴───────────────────────────────────────────────┘
*/

// ============================================================================
// COMMON PATTERNS
// ============================================================================

// ✅ Check if file exists
async function fileExists(filepath) {
    try {
        await fs.access(filepath);
        return true;
    } catch {
        return false;
    }
}

// ✅ Read JSON file
async function readJSON(filepath) {
    const content = await fs.readFile(filepath, 'utf8');
    return JSON.parse(content);
}

// ✅ Write JSON file
async function writeJSON(filepath, data) {
    await fs.writeFile(filepath, JSON.stringify(data, null, 2));
}

// ✅ Ensure directory exists
async function ensureDir(dirpath) {
    await fs.mkdir(dirpath, { recursive: true });
}

// ✅ Read file with default
async function readFileWithDefault(filepath, defaultContent = '') {
    try {
        return await fs.readFile(filepath, 'utf8');
    } catch {
        return defaultContent;
    }
}

// ✅ Copy directory recursively
async function copyDir(src, dest) {
    await fs.mkdir(dest, { recursive: true });
    const entries = await fs.readdir(src, { withFileTypes: true });
    
    for (const entry of entries) {
        const srcPath = path.join(src, entry.name);
        const destPath = path.join(dest, entry.name);
        
        if (entry.isDirectory()) {
            await copyDir(srcPath, destPath);
        } else {
            await fs.copyFile(srcPath, destPath);
        }
    }
}

// ✅ List files recursively
async function listFilesRecursive(dirPath, fileList = []) {
    const entries = await fs.readdir(dirPath, { withFileTypes: true });
    
    for (const entry of entries) {
        const fullPath = path.join(dirPath, entry.name);
        if (entry.isDirectory()) {
            await listFilesRecursive(fullPath, fileList);
        } else {
            fileList.push(fullPath);
        }
    }
    
    return fileList;
}

// ✅ Get file size in human-readable format
function formatBytes(bytes) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

// ============================================================================
// ERROR CODES - COMMON FILE SYSTEM ERRORS
// ============================================================================

/* 
┌──────────┬─────────────────────────────────────────────────────┐
│   CODE   │                  MEANING                            │
├──────────┼─────────────────────────────────────────────────────┤
│ ENOENT   │ File or directory doesn't exist                    │
│ EEXIST   │ File or directory already exists                   │
│ EACCES   │ Permission denied                                  │
│ EISDIR   │ Expected a file but got a directory               │
│ ENOTDIR  │ Expected a directory but got a file               │
│ ENOTEMPTY│ Directory is not empty (can't delete)             │
│ EMFILE   │ Too many open files                                │
│ ENOSPC   │ No space left on device                           │
└──────────┴─────────────────────────────────────────────────────┘
*/

// ✅ Handle specific errors
async function safeReadFile(filepath) {
    try {
        return await fs.readFile(filepath, 'utf8');
    } catch (error) {
        switch (error.code) {
            case 'ENOENT':
                console.log('File not found');
                break;
            case 'EACCES':
                console.log('Permission denied');
                break;
            default:
                console.log('Unknown error:', error.message);
        }
        throw error;
    }
}