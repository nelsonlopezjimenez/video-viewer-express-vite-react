const fs = require("fs");
const path = require("path");

async function listFiles(directoryPath) {
  try {
    const files = await fs.promises.readdir(directoryPath);
    let json = [];

    for (const file of files) {
      const filePath = path.join(directoryPath, file);
      const stats = await fs.promises.stat(filePath);
      if (stats.isFile()) {
        json.push({file: file});  
      }
    }

    return json;
  } catch (err) {
    console.error(`Error listing files in ${directoryPath}:`, err);
    return null;
  }
}

async function main() {
  const directoryPath = "C:\\Users\\Public\\Videos\\2026";
  const fileList = await listFiles(directoryPath);
  if (fileList) {
    console.log(fileList);
    fs.writeFileSync('../data/files.json', JSON.stringify(fileList, null, 2));
  }
}

main();
