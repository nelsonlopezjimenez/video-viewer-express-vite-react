import { readFile } from 'node:fs/promises';

async function getJsonFileData(path) {
  try {
    const filePath = new URL('../data/videosData.json', import.meta.url);
    const contents = await readFile(filePath, { encoding: 'utf8' });
    const data = JSON.parse(contents);
    console.log(data);
    return data;
  } catch (err) {
    console.error(err.message);
  }
}

export default getJsonFileData;