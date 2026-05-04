import fs from 'fs';

// Path to the backup file
const path = '../../data';

// Path to the videos localStorage key
// const videosLs = `videos`;

// Path to the userVideoData localStorage key
// const userVideoDataLs = `userVideoData`;

// Path to the backup file
// const userVideoDataBackupFilePath = `../../data/videos.json`;

// Function to read data from localStorage
// data is videosLs & userVideoDataLs
function readLocalStorageData(item) {
  item=item.toString();
  try {
    const localStorageData = JSON.parse(localStorage.getItem(item));
    return localStorageData;
  } catch (error) {
    console.error(`Error reading from localStorage.getItem(${item}):`, error);
    return null; // Or handle the error appropriately
  }
}

// Function to write data to a file
function writeToFile(data, filePath) {
  try {
    const jsonData = JSON.stringify(data, null, 2); // Use JSON.stringify with indentation for readability
    fs.writeFileSync(`../../data/${filePath}.json`, jsonData);
    console.log(`Backup saved to ../../data/${filePath}.json`);
  } catch (error) {
    console.error('Error writing to file:', error);
  }
}

// lsOps execution
// path is path + videos || path + userVideoData
function lsOps(item, path) {
  const data = readLocalStorageData(item);

  if (data) {
    writeToFile(data, path);
  } else {
    console.log('No data found in localStorage under the key:', item);
  }
}

// Run the backup
// lsOps('videos', 'videos');
// lsOps('videos', 'userVideoData');
