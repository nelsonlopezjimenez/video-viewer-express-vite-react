import fs from 'fs';

const resourcesPath = "./data/resources.json";
const destPath = "./data/vidList.js";

let resources = JSON.parse(fs.readFileSync(resourcesPath));
console.log(resources.opts.url);

fs.writeFileSync(destPath, resources.files.videos,"utf8", (err) => {
    if (err) throw err;
  });
