import fs from 'fs';
import crypto from 'crypto';

// let filepath = 

/**
 * Calculates the SHA256 hash of a file.
 *
 * @param {string} filePath The path to the file.
 * @returns {string} The SHA256 hash of the file.
 * @throws {Error} If the file does not exist or if there is an error reading the file.
 */
function calculateSha256(filePath) {
  try {
    const fileData = fs.readFileSync(filePath);
    const hash = crypto.createHash('md5').update(fileData).digest('hex');
    console.log(`hash: ${hash}`);
    return hash;
  } catch (error) {
    throw new Error(`Error calculating SHA256 hash for file ${filePath}: ${error.message}`);
  }
}

calculateSha256("C:\\Users\\Public\\Videos\\2026\\Data Structure and Algorithm Patterns for LeetCode Interviews - Tutorial [Z_c4byLrNBU].webm");