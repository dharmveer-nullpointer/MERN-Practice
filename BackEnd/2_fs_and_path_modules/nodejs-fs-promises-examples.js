/**
 * ============================================================================
 * NODEJS FILE SYSTEM WITH PROMISES - MODERN APPROACH (RECOMMENDED)
 * ============================================================================
 * 
 * This file demonstrates the MODERN and RECOMMENDED way to work with files
 * using Promises and async/await syntax.
 * 
 * ✅ ADVANTAGES:
 * - Clean, readable code (no callback hell)
 * - Easy error handling with try-catch
 * - Works like synchronous code but non-blocking
 * - Can use await to wait for operations
 * - Easier to debug and maintain
 * 
 * Author: Your Name
 * Date: January 2026
 * Purpose: Learning modern Node.js file operations
 * ============================================================================
 */

import fs from 'fs/promises'; // Must use import, not require!
import fsSync from 'fs'; // For some operations that don't have promise versions
import path from 'path';

console.log('\n========== PROMISES & ASYNC/AWAIT FILE OPERATIONS ==========\n');

// ============================================================================
// SECTION 1: BASIC ASYNC/AWAIT OPERATIONS
// ============================================================================

/**
 * async/await allows you to write asynchronous code that LOOKS synchronous
 * but is actually non-blocking!
 * 
 * - await pauses execution until Promise resolves
 * - Must be inside an async function
 * - Much cleaner than callbacks
 */

async function basicOperations() {
    console.log('--- SECTION 1: BASIC OPERATIONS WITH ASYNC/AWAIT ---\n');
    
    try {
        // 1.1 - Writing a file
        console.log('1.1 - Writing file with promises...');
        await fs.writeFile('promise-example.txt', 'Hello from promises!');
        console.log('✓ File written successfully');
        
        // 1.2 - Reading a file
        console.log('\n1.2 - Reading file...');
        const data = await fs.readFile('promise-example.txt', 'utf8');
        console.log('✓ File content:', data);
        
        // 1.3 - Appending to file
        console.log('\n1.3 - Appending to file...');
        await fs.appendFile('promise-example.txt', '\nAppended with promises!');
        console.log('✓ Text appended');
        
        // 1.4 - Reading updated content
        console.log('\n1.4 - Reading updated file...');
        const updatedData = await fs.readFile('promise-example.txt', 'utf8');
        console.log('✓ Updated content:');
        console.log(updatedData);
        
    } catch (error) {
        console.error('❌ Error:', error.message);
    }
}

// ============================================================================
// SECTION 2: FILE INFORMATION AND CHECKING
// ============================================================================

async function fileInformation() {
    console.log('\n\n--- SECTION 2: FILE INFORMATION ---\n');
    
    try {
        // 2.1 - Check if file exists (using fs.access)
        console.log('2.1 - Checking if file exists...');
        try {
            await fs.access('promise-example.txt');
            console.log('✓ File exists!');
        } catch {
            console.log('❌ File does not exist');
        }
        
        // 2.2 - Get file stats
        console.log('\n2.2 - Getting file statistics...');
        const stats = await fs.stat('promise-example.txt');
        console.log('✓ File stats:', {
            size: stats.size + ' bytes',
            isFile: stats.isFile(),
            isDirectory: stats.isDirectory(),
            created: stats.birthtime.toLocaleString(),
            modified: stats.mtime.toLocaleString(),
            accessed: stats.atime.toLocaleString()
        });
        
        // 2.3 - Read file as Buffer (raw binary data)
        console.log('\n2.3 - Reading file as Buffer...');
        const buffer = await fs.readFile('promise-example.txt');
        console.log('✓ Buffer:', buffer);
        console.log('✓ Buffer length:', buffer.length, 'bytes');
        console.log('✓ Converted to string:', buffer.toString());
        
    } catch (error) {
        console.error('❌ Error:', error.message);
    }
}

// ============================================================================
// SECTION 3: FILE MANIPULATION
// ============================================================================

async function fileManipulation() {
    console.log('\n\n--- SECTION 3: FILE MANIPULATION ---\n');
    
    try {
        // 3.1 - Copy file
        console.log('3.1 - Copying file...');
        await fs.copyFile('promise-example.txt', 'copied-file.txt');
        console.log('✓ File copied to: copied-file.txt');
        
        // 3.2 - Rename file
        console.log('\n3.2 - Renaming file...');
        await fs.rename('copied-file.txt', 'renamed-file.txt');
        console.log('✓ File renamed to: renamed-file.txt');
        
        // 3.3 - Delete file
        console.log('\n3.3 - Deleting file...');
        await fs.unlink('renamed-file.txt');
        console.log('✓ File deleted');
        
    } catch (error) {
        console.error('❌ Error:', error.message);
    }
}