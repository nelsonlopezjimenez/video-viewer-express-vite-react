import path from 'path';

const SetUrl = (videoPath) => {
  // `http://localhost:3210/videos/${video.file}`;
  let url = `http://localhost:3210/videos/`;
  let pathObj=path.parse(videoPath);
  let dirs=`${pathObj.dir.replace('C:\\Users\\Public\\Videos\\','')}`;
  dirs=dirs.replaceAll('\\','/');
  url+=`${dirs}/${pathObj.base}`;
  return url;
}

export default SetUrl;