/**
 * ============================================================================
 * NODEJS FILE SYSTEM (fs) AND PATH MODULE - COMPLETE GUIDE
 * ============================================================================
 * 
 * This file contains detailed examples of:
 * 1. Synchronous File Operations
 * 2. Asynchronous File Operations (Callbacks)
 * 3. Promise-based File Operations (Modern/Recommended)
 * 4. Path Module Operations
 * 
 * Author: Your Name
 * Date: January 2026
 * Purpose: Learning Node.js backend development
 * ============================================================================
 */

const fs = require('fs');
const path = require('path');

console.log('\n========== NODE.JS FILE SYSTEM & PATH MODULE EXAMPLES ==========\n');

// ============================================================================
// SECTION 1: SYNCHRONOUS FILE OPERATIONS (Blocking)
// ============================================================================
console.log('--- SECTION 1: SYNCHRONOUS OPERATIONS ---\n');

/**
 * SYNCHRONOUS operations BLOCK the entire program until they complete.
 * The code execution WAITS at each line.
 * 
 * ⚠️ NOT RECOMMENDED for production servers because:
 * - Blocks the event loop
 * - Prevents handling other requests
 * - Makes your app slow and unresponsive
 * 
 * ✅ GOOD FOR: Simple scripts, one-time operations, build tools
 */

try {
    console.log('1.1 - writeFileSync: Writing file synchronously...');
    fs.writeFileSync('sync-example.txt', 'This is synchronous file writing!');
    console.log('✓ File written successfully');
    
    console.log('\n1.2 - readFileSync: Reading file synchronously...');
    const syncData = fs.readFileSync('sync-example.txt', 'utf8'); // 'utf8' directly converts Buffer to string
    console.log('✓ File content:', syncData);
    
    console.log('\n1.3 - appendFileSync: Appending to file...');
    fs.appendFileSync('sync-example.txt', '\nAppended text!');
    console.log('✓ Text appended');
    
    console.log('\n1.4 - Reading updated file...');
    const updatedData = fs.readFileSync('sync-example.txt', 'utf8');
    console.log('✓ Updated content:', updatedData);
    
} catch (error) {
    console.error('❌ Error in synchronous operations:', error.message);
}

// ============================================================================
