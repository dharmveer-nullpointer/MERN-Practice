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

// ============================================================================
// SECTION 4: DIRECTORY OPERATIONS
// ============================================================================

async function directoryOperations() {
    console.log('\n\n--- SECTION 4: DIRECTORY OPERATIONS ---\n');
    
    try {
        // 4.1 - Create directory
        console.log('4.1 - Creating directory...');
        await fs.mkdir('test-folder', { recursive: true });
        console.log('✓ Directory created: test-folder');
        
        // 4.2 - Create nested directories
        console.log('\n4.2 - Creating nested directories...');
        await fs.mkdir('test-folder/sub-folder/deep-folder', { recursive: true });
        console.log('✓ Nested directories created');
        
        // 4.3 - Write file in directory
        console.log('\n4.3 - Writing file in directory...');
        await fs.writeFile('test-folder/test-file.txt', 'File inside folder!');
        console.log('✓ File created in directory');
        
        // 4.4 - Read directory contents
        console.log('\n4.4 - Reading directory contents...');
        const files = await fs.readdir('test-folder');
        console.log('✓ Files in test-folder:', files);
        
        // 4.5 - Read directory with details
        console.log('\n4.5 - Reading directory with file details...');
        const filesWithDetails = await fs.readdir('test-folder', { withFileTypes: true });
        console.log('✓ Detailed listing:');
        filesWithDetails.forEach(file => {
            console.log(`   ${file.isDirectory() ? '📁' : '📄'} ${file.name}`);
        });
        
        // 4.6 - Remove directory (must be empty)
        console.log('\n4.6 - Cleaning up directories...');
        await fs.unlink('test-folder/test-file.txt'); // Delete file first
        await fs.rmdir('test-folder/sub-folder/deep-folder'); // Remove deepest first
        await fs.rmdir('test-folder/sub-folder');
        await fs.rmdir('test-folder');
        console.log('✓ All directories removed');
        
    } catch (error) {
        console.error('❌ Error:', error.message);
    }
}

// ============================================================================
// SECTION 5: MULTIPLE OPERATIONS IN PARALLEL
// ============================================================================

async function parallelOperations() {
    console.log('\n\n--- SECTION 5: PARALLEL OPERATIONS ---\n');
    
    try {
        // 5.1 - Sequential operations (one after another)
        console.log('5.1 - Sequential operations (slow):');
        const start1 = Date.now();
        await fs.writeFile('file1.txt', 'Content 1');
        await fs.writeFile('file2.txt', 'Content 2');
        await fs.writeFile('file3.txt', 'Content 3');
        const time1 = Date.now() - start1;
        console.log(`✓ Created 3 files sequentially in ${time1}ms`);
        
        // 5.2 - Parallel operations (all at once)
        console.log('\n5.2 - Parallel operations (fast):');
        const start2 = Date.now();
        await Promise.all([
            fs.writeFile('file4.txt', 'Content 4'),
            fs.writeFile('file5.txt', 'Content 5'),
            fs.writeFile('file6.txt', 'Content 6')
        ]);
        const time2 = Date.now() - start2;
        console.log(`✓ Created 3 files in parallel in ${time2}ms`);
        console.log(`⚡ Parallel was ${time1 - time2}ms faster!`);
        
        // 5.3 - Read multiple files in parallel
        console.log('\n5.3 - Reading multiple files in parallel...');
        const [content1, content2, content3] = await Promise.all([
            fs.readFile('file1.txt', 'utf8'),
            fs.readFile('file2.txt', 'utf8'),
            fs.readFile('file3.txt', 'utf8')
        ]);
        console.log('✓ Read all files:', { content1, content2, content3 });
        
        // Cleanup
        await Promise.all([
            fs.unlink('file1.txt'),
            fs.unlink('file2.txt'),
            fs.unlink('file3.txt'),
            fs.unlink('file4.txt'),
            fs.unlink('file5.txt'),
            fs.unlink('file6.txt')
        ]);
        
    } catch (error) {
        console.error('❌ Error:', error.message);
    }
}