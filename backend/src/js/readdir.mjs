import fs from "fs";
import path from "path";
// import moment from "./moment.js";
import crypto from 'crypto';

//! NOT WORKING
// function delay() {
//   setTimeout(() => {
//     console.log(`Delayed timestamp for 1 second.`);
//   }, "1000");
// }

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

async function listFiles(directoryPath) {
  try {
    const files = await fs.promises.readdir(directoryPath);

    const fileInfo = [];

    for (const file of files) {
      const filePath = path.join(directoryPath, file);
      const stats = await fs.promises.stat(filePath);
      //! delay();
      if (stats.isFile()) {
        const timestamp = Date.now();
        let filename=file;
        if(filename.includes(`–`)) {
          filename=filename.replaceAll(`–`, `-`)
        }
        if (filename.includes(`： `)) {
          filename=filename.replaceAll(`： `, ` -`)
        }
        if (filename.includes(`’`)) {
          filename=filename.replaceAll(`’`, `'`)
        }
        if (filename.includes(`｜`)) {
          filename=filename.replaceAll(`｜`, `-`)
        }
        fileInfo.push({
          id: timestamp,
          file: filename,
          path: filePath,
          size: stats.size,
          extname: path.extname,
          length: "00:00:00",
          date: "",
          description: "",
          authors: [],
          needApps: false,
          apps: [],
          needModules: true,
          modules: [],
          rating: 0,
          notes: "",
          showVideo: true,
          chapters: [
            {
              id:Date.now(),
              title: "Introduction",
              time: "00:00:00",
              icon: "bi-bookmark",
            },
          ],
          keywords: ["javascript"],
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
  const directoryPath = "C:\\Users\\Public\\Videos\\apps";
  const fileList = await listFiles(directoryPath);

  if (fileList) {
    console.log(JSON.stringify(fileList, null, 2));
    fs.writeFileSync('../data/apps-vids.json', JSON.stringify(fileList, null, 2));
  }
}

main();
