import fs from "fs-extra";
import path from "path";
import moment from "moment";
import _ from "lodash";
// import SetKeywords from "./SetKeywords.mjs";
import crypto from 'crypto';

const {isArray, cloneDeep} = _;
const resourcesPath = "./data/resources.json";

let resources = JSON.parse(fs.readFileSync(resourcesPath))
  , extensions = resources.opts.extensions;

const rpt = {
  "files":{
    "audios": {
      "preCt": resources.files.audios.length,
    },
    "documents": {
      "preCt": resources.files.documents.length,
    },
    "images": {
      "preCt": resources.files.images.length,
    },
    "videos": {
      "preCt": resources.files.videos.length,
    }
  }
};

const resetList = resources.opts.resetList
  , typeSearch = resources.opts.typeSearch; //! remove BOTH after ui implementation;

if (resetList === true) {
  resources.files = {audios:[],documents:[],images:[],videos:[]}
}

let list = resources;
const arr  = Object.keys(resources[typeSearch]);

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

function FileInfo(filePath) {
  let fileInfo = path.parse(filePath);
  fileInfo.ext = fileInfo.ext.toLowerCase();
  const extExist = {};
  for (const key of Object.keys(resources.opts.extensions)) {
    if (_.includes(resources.opts.extensions[key], fileInfo.ext)) {
      extExist.fileType = key;
      extExist.exists = true;
    }
  }
  if (extExist.exists === true) {
    const stats = fs.statSync(filePath); // Synchronous for simplicity
    if (fs.statSync(filePath).isDirectory()) {
      // add feature to search for directories (like node_modules)
    } else if (fs.statSync(filePath).isFile()) {
      fileInfo.sizeKb = `${stats.size} kb`;
      fileInfo.sizeMb = `${Number((stats.size / 1024 / 1024).toFixed(2))} mb`;
      // fileInfo.lastModified = moment(stats.mtime).valueOf();
      // fileInfo.created = moment(stats.birthtime).valueOf();
      // fileInfo.accessed = moment(stats.atime).valueOf();
      fileInfo.lastModified = stats.mtime;
      fileInfo.created = stats.birthtime;
      fileInfo.accessed = stats.atime;
      // fileInfo.nameLower = fileInfo.name.toLowerCase();
      // fileInfo.keywords = SetKeywords(name);
      if (_.includes(resources.opts.extensions.audios, fileInfo.ext) && list.opts.findAudios === true) {
        fileInfo.id = _.uniqueId('aud_');
        list[typeSearch].audios.push(fileInfo);
      } else if (_.includes(resources.opts.extensions.documents, fileInfo.ext) && list.opts.findDocuments === true) {
        fileInfo.id = _.uniqueId('doc_');
        list[typeSearch].documents.push(fileInfo);
      } else if (_.includes(resources.opts.extensions.images, fileInfo.ext) && list.opts.findImages === true) {
        fileInfo.id = _.uniqueId('img_');
        list[typeSearch].images.push(fileInfo);
      } else if (_.includes(resources.opts.extensions.videos, fileInfo.ext) && list.opts.findVideos === true) {
        fileInfo.id = _.uniqueId('vid_');
        fileInfo.hash = calculateSha256(filePath);
        // list.opts.excludeCryptic.push(fileInfo.base.slice(fileInfo.base.lastIndexOf("-"),fileInfo.base.lastIndexOf(".")));
        // fileInfo.excludedCryptic = fileInfo.base.slice(fileInfo.base.lastIndexOf("-"),fileInfo.base.lastIndexOf("."));
        // fileInfo.nameNoCrypticId = fileInfo.base.slice(0,fileInfo.base.lastIndexOf("-"));
        // fileInfo.keywords = SetKeywords(fileInfo.nameNoCrypticId);
        // fileInfo.nameLower = fileInfo.nameNoCrypticId.toLowerCase();
        let dirpath = fileInfo.dir.replace(/\\/g, '/');
        let dirArr = dirpath.split("/");
        let dirArr2 = dirArr.slice(4); 
        let newPath = "";
        dirArr2.forEach(element => {
          newPath += element + '/';
        });
        fileInfo.url = `${list.opts.url}${newPath}${fileInfo.base}`;
        // fileInfo.rating = 0;
        list[typeSearch].videos.push(fileInfo);
      }
    } 
    return fileInfo;
  }
}

function removeDuplicates(list, arr, typeSearch) {
  // Create a copy to avoid modifying the original
  const data = cloneDeep(list);

  for (const typeFile of arr) {
    // const tf = typeFile;
    if (!isArray(data[typeSearch][typeFile])) {
      console.warn(`${typeFile} array is not an array. Returning original data.`);
      return data;
    }
    
    const uniqueFiles = [];
    const seen = {}; // Use a simple object as a hash map
    
    for (const res of data[typeSearch][typeFile]) {
      const key = `${res.hash}`; 
      if (!seen[key]) {
        uniqueFiles.push(res);
        seen[key] = true;
      }
    }
    // Replace the original typeFile array with the unique array
    data[typeSearch][typeFile] = uniqueFiles;
    // console.log("");
  } 
  return data;
}


function FindFiles() {
  const startTime = moment().valueOf();
  console.log(`\nStart Time: ${moment(startTime).format("HH:mm:ss")}`);
  const searchPath = resources.opts.searchPath; // Replace with your directory
  const files = fs.readdirSync(searchPath, { recursive: resources.opts.recursive });
  // const excludeCryptic = [];
  files.forEach((file) => {
    const filePath = path.join(searchPath, file);
    FileInfo(filePath);
  });
  //! hmmm
  const cleanedData = removeDuplicates(list, arr, typeSearch);
  list = cleanedData;

  list.files.audios =  _.orderBy(list.files.audios, ['nameLower'], ['asc']);
  list.files.documents =  _.orderBy(list.files.documents, ['nameLower'], ['asc']);
  list.files.images =  _.orderBy(list.files.images, ['nameLower'], ['asc']);
  list.files.videos =  _.orderBy(list.files.videos, ['nameLower'], ['asc']);
  // list.files.videos =  _.orderBy(list.files.videos, ['sizeMb'], ['asc']);
  // list.files.modules =  _.orderBy(list.files.modules, ['nameLower'], ['asc']);
  // list.files.websites =  _.orderBy(list.files.websites, ['nameLower'], ['asc']);

  const endTime = moment().valueOf();
  const duration = endTime - startTime;
  
  console.log(`  End Time: ${moment(endTime).format("HH:mm:ss")}`);
  console.log(`  Run Time: ${moment.utc(duration).format("HH:mm:ss")}`);

  if (resources.opts.showStats == true) {
    console.log(
      `Files found (by type)\n  Audio: ${list.files.audios.length}\n  Doc: ${list.files.documents.length}\n  Images: ${list.files.images.length}\n  Videos: ${list.files.videos.length}`
    );
  }
  if (resources.opts.showJson == true) {
    console.log(JSON.stringify(list, null, 2));

  }

  fs.writeFile(resourcesPath, JSON.stringify(list), "utf8", (err) => {
    if (err) throw err;
  });
  return list;
}

export default FindFiles;
