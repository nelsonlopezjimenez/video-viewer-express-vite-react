const fs = require("fs");
const path = require("path");
const moment = require("./moment.js");

//! NOT WORKING
// function delay() {
//   setTimeout(() => {
//     console.log(`Delayed timestamp for 1 second.`);
//   }, "1000");
// }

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
        let filename;
        if(file.includes(`–`)) {
          filename=file.replaceAll(`–`, `-`)
        }
        if (file.includes(`： `)) {
          filename=file.replaceAll(`： `, ` -`)
        }
        if (file.includes(`’`)) {
          filename=file.replaceAll(`’`, `'`)
        }
        if (file.includes(`｜`)) {
          filename=file.replaceAll(`｜`, `-`)
        }
        fileInfo.push({
          id: timestamp,
          filename: filename,
          path: filePath,
          size: stats.size,
          length: "00:00:00",
          date: "2025",
          authors: ["XYZ"],
          needApps: false,
          apps: [],
          needModules: true,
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
    fs.writeFileSync('../data/vids1.json', JSON.stringify(fileList, null, 2));
  }
}

main();
