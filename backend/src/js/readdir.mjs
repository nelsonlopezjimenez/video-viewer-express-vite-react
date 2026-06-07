import fs from "fs";
import path from "path";
import { setTimeout as setTimeoutPromise } from 'node:timers/promises';
// import moment from "./moment.js";
import crypto from 'crypto';

let timestamp;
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
    return hash;
  } catch (error) {
    throw new Error(`Error calculating SHA256 hash for file ${filePath}: ${error.message}`);
  }
}

function createTimeStamp() {
  timestamp = Date.now();
}

async function listFiles(directoryPath) {
  try {
    const files = await fs.promises.readdir(directoryPath, {recursive:true});

    const fileInfo = [];

    for (const file of files) {
      const filePath = path.join(directoryPath, file);
      const stats = await fs.promises.stat(filePath);
      //! delay();
      if (stats.isFile()) {
        // const timestamp =  Date.now();
        // const timestamp =  setTimeout(createTimeStamp(), 1000);
        const ac = new AbortController();
        const signal = ac.signal;

        setTimeoutPromise(1000, createTimeStamp(), { signal })
          .then(console.log)
          .catch((err) => {
            if (err.name === 'AbortError')
              console.error('The timeout was aborted');
          });

        ac.abort();
        let filename=file;
        // if(filename.includes(`–`)) {
        //   filename=filename.replaceAll(`–`, `-`)
        // }
        // if (filename.includes(`： `)) {
        //   filename=filename.replaceAll(`： `, `-`)
        // }
        // if (filename.includes(`,`)) {
        //   filename=filename.replaceAll(`,`, `-`)
        // }
        // if (filename.includes(`’`)) {
        //   filename=filename.replaceAll(`’`, `'`)
        // }
        // if (filename.includes(`｜`)) {
        //   filename=filename.replaceAll(`｜`, `-`)
        // }
        // if (filename.includes(`(`)) {
        //   filename=filename.replaceAll(`(`, ``)
        // }
        // if (filename.includes(`)`)) {
        //   filename=filename.replaceAll(`)`, ``)
        // }
        // if (filename.includes(`&`)) {
        //   filename=filename.replaceAll(`&`, `and`)
        // }
        // if (filename.includes(` - `)) {
        //   filename=filename.replaceAll(` - `, `-`)
        // }
        // if (filename.includes(` `)) {
        //   filename=filename.replaceAll(` `, `-`)
        // }
        fileInfo.push({
          id: timestamp,
          file: filename,
          description: "",
          path: filePath,
          extname: path.extname,
          size: stats.size,
          length: "00:00:00",
          deprecated: false,
          date: "",
          authors: [],
          needApps: false,
          apps: [],
          needModules: false,
          modules: [],
          rating: 0,
          chapters: [
            {
              id:Date.now(),
              title: "Introduction",
              time: "00:00:00",
              icon: "bi-bookmark",
            },
          ],
          keywords: [""],
          notes: "",
        });
      }
    }
    return fileInfo;
  } catch (err) {
    console.error(`Error listing files in ${directoryPath}:`, err);
    return null;
  }
}

async function main() {
  const directoryPath = "C:\\videos\\candidates";
  const fileList = await listFiles(directoryPath);

  if (fileList) {
    console.log(JSON.stringify(fileList, null, 2));
    fs.writeFileSync('../data/video-candidates.json', JSON.stringify(fileList, null, 2));
  }
}

main();
