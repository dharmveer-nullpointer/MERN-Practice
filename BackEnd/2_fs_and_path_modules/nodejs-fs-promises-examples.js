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