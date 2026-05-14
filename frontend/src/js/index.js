// import lsOps from '../js/lsOps.mjs';
// import fs from 'fs';

// Path to the backup file
const path = '../../data';

let maxWatched=15, powerUser=false, showDeprecatedVideos, userVideoData, videosData;
const addAppModClose = document.querySelectorAll(
  '[id="btnCancelAddAppMod1"], [id="btnCancelAddAppMod2"]'
);

document.addEventListener('DOMContentLoaded', function() {
  console.log('DOM fully loaded!');
  init();
});

// Apps dropdown eventListeners
document.getElementById("btnAll").addEventListener("click", async () => {
  buildSelect(document.getElementById("btnAll").getAttribute("data-dropdown-name"));
});
document.getElementById("li-Canvas").addEventListener("click", async () => {
  buildSelect(document.getElementById("li-Canvas").getAttribute("data-dropdown-name"));
});
document.getElementById("li-React").addEventListener("click", async () => {
  buildSelect(document.getElementById("li-React").getAttribute("data-dropdown-name"));
});
document.getElementById('li-Vsc').addEventListener('click', async () => {
  buildSelect(document.getElementById('li-Vsc').getAttribute('data-dropdown-name'));
})
document.getElementById('li-NodeJs').addEventListener('click', async () => {
  buildSelect(document.getElementById('li-NodeJs').getAttribute('data-dropdown-name'));
})
document.getElementById('li-Git').addEventListener('click', async () => {
  buildSelect(document.getElementById('li-Git').getAttribute('data-dropdown-name'));
});
document.getElementById("li-Express").addEventListener("click", async () => {
  buildSelect(
    document.getElementById("li-Express").getAttribute("data-dropdown-name")
  );
});
document.getElementById("li-Mongodb").addEventListener("click", async () => {
  buildSelect(document.getElementById("li-Mongodb").getAttribute("data-dropdown-name"));
});
document.getElementById('li-Css').addEventListener('click', async () => {
  buildSelect(document.getElementById('li-Css').getAttribute('data-dropdown-name'));
})
document.getElementById('li-Html').addEventListener('click', async () => {
  buildSelect(document.getElementById('li-Html').getAttribute('data-dropdown-name'));
});
document.getElementById("li-JavaScript").addEventListener("click", async () => {
  buildSelect(document.getElementById("li-JavaScript").getAttribute("data-dropdown-name"));
});
document.getElementById("li-TypeScript").addEventListener("click", async () => {
  buildSelect(document.getElementById("li-TypeScript").getAttribute("data-dropdown-name"));
});
document.getElementById('li-Vite').addEventListener('click', async () => {
  buildSelect(document.getElementById('li-Vite').getAttribute('data-dropdown-name'));
});
document.getElementById("li-MaterialUi").addEventListener("click", async () => {
  buildSelect( document.getElementById("li-MaterialUi").getAttribute("data-dropdown-name"));
});
document.getElementById("li-Tailwind").addEventListener("click", async () => {
  buildSelect(document.getElementById("li-Tailwind").getAttribute("data-dropdown-name"));
});

const btnEditVideoData = document.getElementById("btnEditVideoData");
const btnPause = document.getElementById("btnPause");
const btnSetChapter = document.getElementById("btnSetChapter");
const btnSettings = document.getElementById("btnSettings");
const btnSkipBack10 = document.getElementById("btnSkipBack10");
const btnSkipFwd10 = document.getElementById("btnSkipFwd10");
const btnSubmitChapter = document.getElementById("btnSubmitChapter");
const btnSubmitSettings = document.getElementById("btnSubmitSettings");
const btnSubmitAddAppMod = document.getElementById("btnSubmitAddAppMod");
const btnSubmitEditedVideoData = document.getElementById("btnSubmitEditedVideoData");


const inpAuthors = document.getElementById("inpAuthors");
const inpAppsRequired = document.getElementById("inpAppsRequired");
const inpModsRequired = document.getElementById("inpModsRequired");
const inpSearch = document.getElementById("inpSearch");
const inpShowDeprecatedVideos = document.getElementById("inpShowDeprecatedVideos");
const inpShowVideo = document.getElementById("inpShowVideo");
const inpRating = document.getElementById("inpRating");

const spanAddApp = document.getElementById("spanAddApp");
const spanAddMod = document.getElementById("spanAddMod");
const spanRatingValue = document.getElementById("spanRatingValue");

const videoEl = document.getElementById("video");
const videoSrc = document.getElementById("sourceVideo");

const selVideo = document.getElementById("selVideo");

const dqi = (id) => {
  return document.querySelector(`#${id}`);
};

addAppModClose.forEach((button) => {
  button.addEventListener("click", function (event) {
    dqi("formAddAppMod").reset();
  });
});
btnEditVideoData.addEventListener("click", function () {
  if (!$("#sourceVideo").attr("src") === false) {
    $("#btnSubmitEditedVideoData").removeAttr("disabled");
    const id = Number($(`#video`).attr("data-video-id"));
    editVideoData(id);
  } else {
    $("#btnSubmitEditedVideoData").attr("disabled", "");
    alert(`You must select a video before you can edit it\'s data`);
  }
});
btnPause.addEventListener("click", function () {
  setPausedChapter();
});
btnSetChapter.addEventListener("click", function () {
  addChapter();
});
btnSettings.addEventListener("click", function () {
  editSettings();
});
btnSkipBack10.addEventListener("click", function () {
  const currentPlaybackTime = video.currentTime;
  const rewindTime = currentPlaybackTime - 10;
  if (rewindTime < 0) {
    rewindTime = 0;
  }
  video.currentTime = rewindTime;
});
btnSkipFwd10.addEventListener("click", function () {
  const currentPlaybackTime = video.currentTime;
  const forwardTime = currentPlaybackTime + 10;
  if (forwardTime < 0) {
    forwardTime = 0;
  }
  video.currentTime = forwardTime;
});
btnSubmitAddAppMod.addEventListener("click", function (event) {
  event.preventDefault();
  const id = Number(dqi("divAddRequiredTitle").getAttribute("data-video-id"));
  const type = dqi("divAddRequiredTitle").getAttribute("data-video-type");
  const video = getVideoData(id);
  const name = dqi("inpObjAppModName").value;
  const version = dqi("inpVideosVersion").value;
  const isAvailable = dqi("inpIsAvailable").checked;
  if (type === "app") {
    video.apps.push({
      id: Date.now(),
      name: name,
      videoVersion: version,
      versionAvailable: isAvailable,
    });
    video.apps = _.sortBy(video.apps, "name");
  } else {
    video.modules.push({
      id: Date.now(),
      name: name,
      videoVersion: version,
      versionAvailable: isAvailable,
    });
    video.modules = _.sortBy(video.modules, "name");
  }
  updateVideo2VideosData(video);
  addTableRow(video);
  dqi("formAddAppMod").reset();
});
btnSubmitChapter.addEventListener("click", function () {
  submitChapter();
});
btnSubmitEditedVideoData.addEventListener("click", function () {
  const video = getVideoData(
    Number($("#btnSubmitEditedVideoData").attr("data-video-id"))
  );
  setVideoData(video);
});
btnSubmitSettings.addEventListener("click", function () {
  submitSettings();
});
inpAppsRequired.addEventListener("click", function () {
  const checked = dqi("inpAppsRequired").checked;
  if (checked === true) {
    $("#spanAddApp").removeClass("d-none");
    $("#divAppsRequired").removeClass("d-none");
  } else {
    $("#spanAddApp").addClass("d-none");
    $("#divAppsRequired").addClass("d-none");
  }
});
inpRating.addEventListener("input", async () => {
  spanRatingValue.innerHTML = inpRating.value;
  setRating(inpRating.value);
});
inpSearch.addEventListener("keyup", function () {
  let val = document.querySelector("#inpSearch").value;
  if(val.length >= 3) {
    buildSelect(val);
}
});
inpShowDeprecatedVideos.addEventListener("click", function () {
  const checked = dqi("inpShowDeprecatedVideos").checked;
  showDeprecatedVideos ? true : false;
});
inpModsRequired.addEventListener("click", function () {
  const checked = dqi("inpModsRequired").checked;
  if (checked === true) {
    $("#spanAddMod").removeClass("d-none");
    $("#divModsRequired").removeClass("d-none");
  } else {
    $("#spanAddMod").addClass("d-none");
    $("#divModsRequired").addClass("d-none");
  }
});
spanAddApp.addEventListener("click", function () {
  const id = Number(this.getAttribute("data-video-id"));
  addAppMod(id, "app");
});
spanAddMod.addEventListener("click", function () {
  const id = Number(this.getAttribute("data-video-id"));
  addAppMod(id, "mod");
});
selVideo.addEventListener("change", function () {
  if(videoEl.currentSrc !== '') {
    let src = videoEl.currentSrc.slice(videoEl.currentSrc.lastIndexOf('/')+1, videoEl.currentSrc.lastIndexOf('.')).replaceAll('%20', ' ');
    let time = formatTime(videoEl.currentTime);
    console.log(`Video ${src} stopped at: ${time}.`);
  }
  const selectedOption = this.options[this.selectedIndex];
  const id = selectedOption.value;
  loadVideo(Number(id));
});
const tooltipTriggerList = document.querySelectorAll(
  '[data-bs-toggle="tooltip"]'
);
const tooltipList = [...tooltipTriggerList].map(
  (tooltipTriggerEl) => new bootstrap.Tooltip(tooltipTriggerEl)
);

//! Initial User Data
let initialUserVideoData = {
  user: {
    lastName: "",
    firstName: "",
    logonAcct: "",
  },
  watched: [],
  favorites: [],
  chapters: [],
}
//! Initial Video Data
let initialVideosData = {
  current: [
    {
      id: 1776019938336,
      file: "Data Structure and Algorithm Patterns for LeetCode Interviews - Tutorial [Z_c4byLrNBU].webm",
      description: "",
      path: "C:\\Users\\Public\\Videos\\2026\\Data Structure and Algorithm Patterns for LeetCode Interviews - Tutorial [Z_c4byLrNBU].webm",
      extname: "webm",
      size: 126209922,
      length: "01:15:02",
      date: "",
      authors: [""],
      deprecated: true,
      needApps: false,
      apps: [],
      needModules: false,
      modules: [],
      rating: 0,
      chapters: [
        {
          id: 1776127489291,
          title: "Introduction",
          time: "00:00:00",
        },
      ],
      keywords: [""],
    },
    {
      id: 1776019938337,
      file: "ES6 Tutorial - Learn Modern JavaScript in 1 Hour [NCwa_xi0Uuc].webm",
      description: "",
      path: "C:\\Users\\Public\\Videos\\2026\\ES6 Tutorial - Learn Modern JavaScript in 1 Hour [NCwa_xi0Uuc].webm",
      extname: "webm",
      size: 78801641,
      length: "00:50:04",
      date: "",
      authors: [""],
      deprecated: true,
      needApps: false,
      apps: [],
      needModules: false,
      modules: [],
      rating: 0,
      chapters: [
        {
          id: 1776127531096,
          title: "Introduction",
          time: "00:00:00",
        },
        {
          id: 1776127532891,
          title: "index.js",
          time: "00:02:00",
        },
        {
          id: 1776128707504,
          title: "Say Hello example",
          time: "00:02:38",
        },
        {
          id: 1776128788223,
          title: "Object  example",
          time: "00:08:50",
        },
        {
          id: 1776128890567,
          title: "Object Method example",
          time: "00:19:05",
        },
        {
          id: 1776128854007,
          title: "Concat example",
          time: "00:29:52",
        },
      ],
      keywords: [""],
    },
    {
      id: 1776019938339,
      file: "GO-file-managment-goals-1d.mp4",
      description: "",
      path: "C:\\Users\\Public\\Videos\\2026\\GO-file-managment-goals-1d.mp4",
      extname: "mp4",
      size: 115228616,
      length: "00:01:50",
      date: "",
      authors: [""],
      deprecated: false,
      needApps: false,
      apps: [
        {
          id: 1776521181044,
          name: "Go",
          videoVersion: "1.0.1",
          versionAvailable: true,
        },
      ],
      needModules: false,
      modules: [],
      rating: 0,
      chapters: [
        {
          id: 1776127573149,
          title: "Introduction",
          time: "00:00:00",
        },
      ],
      keywords: [""],
    },
    {
      id: 1776019938340,
      file: "GO-file-managment-taskbar-1f.mp4",
      description: "",
      path: "C:\\Users\\Public\\Videos\\2026\\GO-file-managment-taskbar-1f.mp4",
      extname: "mp4",
      size: 248164627,
      length: "00:04:09",
      date: "",
      authors: [""],
      deprecated: false,
      needApps: false,
      apps: [],
      needModules: false,
      modules: [],
      rating: 0,
      chapters: [
        {
          id: 1776127591904,
          title: "Introduction",
          time: "00:00:00",
        },
      ],
      keywords: [""],
    },
    {
      id: 1776019938341,
      file: "GO-file-mgmt-working-with-folders-1h.mp4",
      description: "",
      path: "C:\\Users\\Public\\Videos\\2026\\GO-file-mgmt-working-with-folders-1h.mp4",
      extname: "mp4",
      size: 619190664,
      length: "00:10:39",
      date: "",
      authors: [""],
      deprecated: false,
      needApps: false,
      apps: [],
      needModules: false,
      modules: [],
      rating: 0,
      chapters: [
        {
          id: 1776127604019,
          title: "Introduction",
          time: "00:00:00",
        },
      ],
      keywords: [""],
    },
    {
      id: 1776019938342,
      file: "Intro to Backend Web Development - Node.js & Express Tutorial for Beginners [KOutPbKc9UM].webm",
      description: "",
      path: "C:\\Users\\Public\\Videos\\2026\\Intro to Backend Web Development - Node.js & Express Tutorial for Beginners [KOutPbKc9UM].webm",
      extname: "webm",
      size: 274893757,
      length: "02:26:21",
      date: "",
      authors: [""],
      deprecated: true,
      needApps: false,
      apps: [],
      needModules: false,
      modules: [],
      rating: 0,
      chapters: [
        {
          id: 1776127618916,
          title: "Introduction",
          time: "00:00:00",
        },
      ],
      keywords: [""],
    },
    {
      id: 1776019938343,
      file: "Learn React JS - Full Beginners Tutorial & Practice Projects [x4rFhThSX04].webm",
      description: "",
      path: "C:\\Users\\Public\\Videos\\2026\\Learn React JS - Full Beginners Tutorial & Practice Projects [x4rFhThSX04].webm",
      extname: "webm",
      size: 1984960937,
      length: "15:40:53",
      date: "",
      authors: [""],
      deprecated: true,
      needApps: false,
      apps: [],
      needModules: false,
      modules: [],
      rating: 0,
      chapters: [
        {
          id: 1776127641699,
          title: "Introduction",
          time: "00:00:00",
        },
      ],
      keywords: [""],
    },
    {
      id: 1776019938344,
      file: "Material UI (MUI) Complete Course - Master Reacts Most Popular UI Library [XQVcsGbMBCM].webm",
      description: "",
      path: "C:\\Users\\Public\\Videos\\2026\\Material UI (MUI) Complete Course - Master Reacts Most Popular UI Library [XQVcsGbMBCM].webm",
      extname: "webm",
      size: 595758053,
      length: "01:26:01",
      date: "",
      authors: [""],
      deprecated: true,
      needApps: false,
      apps: [],
      needModules: false,
      modules: [],
      rating: 0,
      chapters: [
        {
          id: 1776127684799,
          title: "Introduction",
          time: "00:00:00",
        },
        {
          id: 1776478409774,
          title: "Installation",
          time: "00:00:38",
        },
      ],
      keywords: [""],
    },
    {
      id: 1776019938345,
      file: "MERN Stack Tutorial for Beginners with Deployment - 2025 [F9gB5b4jgOI].webm",
      description: "",
      path: "C:\\Users\\Public\\Videos\\2026\\MERN Stack Tutorial for Beginners with Deployment - 2025 [F9gB5b4jgOI].webm",
      extname: "webm",
      size: 568454172,
      length: "03:34:54",
      date: "2025",
      authors: ["freecodecamp.org"],
      deprecated: true,
      needApps: false,
      apps: [],
      needModules: true,
      modules: [
        {
          id: 1776473121545,
          name: "express",
          videoVersion: "4.18.2",
          versionAvailable: true,
        },
        {
          id: 1776544448143,
          name: "mongoose",
          videoVersion: "7.1.0",
          versionAvailable: true,
        },
      ],
      rating: 0,
      chapters: [
        {
          id: 1776127702303,
          title: "Introduction",
          time: "00:00:00",
        },
        {
          id: 1776127714909,
          title: "Tutorial Overview",
          time: "00:00:24",
        },
        {
          id: 1776200440079,
          title: "Node.js info and install",
          time: "00:01:56",
        },
        {
          id: 1776200720596,
          title: "Directory setup",
          time: "00:02:22",
        },
        {
          id: 1776200699402,
          title: "MERN Stack Overview",
          time: "00:02:58",
        },
        {
          id: 1776200925638,
          title: "Backend",
          time: "00:06:10",
        },
        {
          id: 1776201228586,
          title: "npm init",
          time: "00:06:28",
        },
        {
          id: 1776201289229,
          title: "npm i express",
          time: "00:06:43",
        },
        {
          id: 1776201762710,
          title: '"type": "module"',
          time: "00:09:27",
        },
        {
          id: 1776201917587,
          title: "package.json scripts",
          time: "00:10:27",
        },
        {
          id: 1776202006453,
          title: "First route",
          time: "00:11:39",
        },
        {
          id: 1776202344204,
          title: "API explanation",
          time: "00:13:08",
        },
        {
          id: 1776203424632,
          title: "Status Codes",
          time: "00:19:45",
        },
        {
          id: 1776203787639,
          title: "nodemon",
          time: "00:26:04",
        },
        {
          id: 1776203775509,
          title: "npm start",
          time: "00:28:07",
        },
        {
          id: 1776203865895,
          title: "More routes",
          time: "00:29:37",
        },
        {
          id: 1776344314298,
          title: "controllers folder",
          time: "00:39:19",
        },
        {
          id: 1776344249690,
          title: "src folder",
          time: "00:43:12",
        },
        {
          id: 1776344874376,
          title: "MongoDb ",
          time: "00:44:16",
        },
        {
          id: 1776345250158,
          title: "MongoDB Atlas",
          time: "00:47:04",
        },
        {
          id: 1776538161164,
          title: "Install mongoose@7.0.3",
          time: "00:49:56",
        },
        {
          id: 1776544524365,
          title: "npm i dotenv",
          time: "00:55:14",
        },
        {
          id: 1776545607305,
          title: "last viewed",
          time: "00:57:02",
        },
      ],
      keywords: ["mongodb", "express", "react", "node", "javascript"],
      notes: "",
    },
    {
      id: 1776019938346,
      file: "Node JS Full Course 2024 - Complete Backend Development Course - Part 1 [MIJt9H69QVc].webm",
      description: "",
      path: "C:\\Users\\Public\\Videos\\2026\\Node JS Full Course 2024 - Complete Backend Development Course - Part 1 [MIJt9H69QVc].webm",
      extname: "webm",
      size: 1455758017,
      length: "11:06:04",
      date: "",
      authors: [""],
      deprecated: true,
      needApps: false,
      apps: [],
      needModules: false,
      modules: [],
      rating: 0,
      chapters: [
        {
          id: 1776127758007,
          title: "Introduction",
          time: "00:00:00",
        },
      ],
      keywords: [""],
    },
    {
      id: 1776019938347,
      file: "Node JS Tutorial For Beginners 2025 - Node JS Backend Tutorials Step by Step With Example [yGl3f0xTl_0].webm",
      description: "",
      path: "C:\\Users\\Public\\Videos\\2026\\Node JS Tutorial For Beginners 2025 - Node JS Backend Tutorials Step by Step With Example [yGl3f0xTl_0].webm",
      extname: "webm",
      size: 452100957,
      length: "02:34:50",
      date: "",
      authors: [""],
      deprecated: true,
      needApps: false,
      apps: [],
      needModules: false,
      modules: [],
      rating: 0,
      chapters: [
        {
          id: 1776127769893,
          title: "Introduction",
          time: "00:00:00",
        },
      ],
      keywords: [""],
    },
    {
      id: 1776019938348,
      file: "Node.js Crash Course [32M1al-Y6Ag].webm",
      description: "",
      path: "C:\\Users\\Public\\Videos\\2026\\Node.js Crash Course [32M1al-Y6Ag].webm",
      extname: "webm",
      size: 174807865,
      length: "02:06:34",
      date: "2024",
      authors: ["@traversymedia"],
      deprecated: true,
      needApps: true,
      apps: [
        {
          id: 1776473364933,
          name: "Node.js",
          videoVersion: "20.12.2",
          versionAvailable: false,
          ourVersion: "24.4.1",
          isCompatible: true,
        },
      ],
      needModules: true,
      modules: [],
      rating: 0,
      chapters: [
        {
          id: 1776127783370,
          title: "Introduction",
          time: "00:00:00",
        },
      ],
      keywords: ["node.js", "javascript"],
    },
    {
      id: 1776019938349,
      file: "Node.js Crash Course [fBNz5xF-Kx4].webm",
      description: "",
      path: "C:\\Users\\Public\\Videos\\2026\\Node.js Crash Course [fBNz5xF-Kx4].webm",
      extname: "webm",
      size: 272164393,
      length: "01:30:07",
      date: "unknown",
      authors: ["@traversymedia"],
      deprecated: true,
      needApps: true,
      apps: [
        {
          id: 1776473309060,
          name: "Node.js",
          videoVersion: "10.15.1",
          versionAvailable: false,
          ourVersion: "24.4.1",
          isCompatible: false,
        },
      ],
      needModules: false,
      modules: [],
      rating: 0,
      chapters: [
        {
          id: 1776127795940,
          title: "Introduction",
          time: "00:00:00",
        },
      ],
      keywords: [],
    },
    {
      id: 1776019938350,
      file: "React Tutorial for Beginners [SqcY0GlETPk].webm",
      description: "",
      path: "C:\\Users\\Public\\Videos\\2026\\React Tutorial for Beginners [SqcY0GlETPk].webm",
      extname: "webm",
      size: 184210986,
      length: "01:20:03",
      date: "",
      authors: [""],
      deprecated: true,
      needApps: false,
      apps: [],
      needModules: false,
      modules: [],
      rating: 0,
      chapters: [
        {
          id: 1776127809761,
          title: "Introduction",
          time: "00:00:00",
        },
      ],
      keywords: [""],
    },
    {
      id: 1776019938351,
      file: "React Tutorial Full Course - Beginner to Pro (React 19, 2025) [TtPXvEcE11E].webm",
      description: "",
      path: "C:\\Users\\Public\\Videos\\2026\\React Tutorial Full Course - Beginner to Pro (React 19, 2025) [TtPXvEcE11E].webm",
      extname: "webm",
      size: 7067050494,
      length: "11:32:03",
      date: "",
      authors: [""],
      deprecated: true,
      needApps: false,
      apps: [],
      needModules: false,
      modules: [],
      rating: 0,
      chapters: [
        {
          id: 1776127822872,
          title: "Introduction",
          time: "00:00:00",
        },
      ],
      keywords: [""],
    },
    {
      id: 1776019938352,
      file: "Tailwind CSS v4 Full Course 2025 - Master Tailwind in One Hour [6biMWgD6_JY].webm",
      description: "",
      path: "C:\\Users\\Public\\Videos\\2026\\Tailwind CSS v4 Full Course 2025 - Master Tailwind in One Hour [6biMWgD6_JY].webm",
      extname: "webm",
      size: 125373973,
      length: "00:54:20",
      date: "",
      authors: [""],
      deprecated: true,
      needApps: false,
      apps: [],
      needModules: false,
      modules: [],
      rating: 0,
      chapters: [
        {
          id: 1776127833700,
          title: "Introduction",
          time: "00:00:00",
        },
        {
          id: 1776477844112,
          title: "Introduction to Tailwind CSS",
          time: "00:02:39",
        },
        {
          id: 1776478021477,
          title: "Tailwind Fundamentals: The Basics",
          time: "00:07:34",
        },
        {
          id: 1776478218975,
          title: "Margins &  Padding",
          time: "00:13:45",
        },
      ],
      keywords: [""],
    },
    {
      id: 1776019938353,
      file: "The TypeScript Course for JS Devs [K01hLNDdqg4].webm",
      description: "",
      path: "C:\\Users\\Public\\Videos\\2026\\The TypeScript Course for JS Devs [K01hLNDdqg4].webm",
      extname: "webm",
      size: 1712908458,
      length: "04:24:18",
      date: "unknown",
      authors: ["Boot.Dev", "Web Dev Simplified"],
      deprecated: true,
      needApps: false,
      apps: [],
      needModules: true,
      modules: [
        {
          id: 1776473224949,
          name: "Typescript",
          videoVersion: "",
          versionAvailable: true,
        },
      ],
      rating: 0,
      chapters: [
        {
          id: 1776127865081,
          title: "Introduction",
          time: "00:00:00",
        },
      ],
      keywords: [],
    },
    {
      id: 1776019938354,
      file: "TypeScript Full Course 2026 - Learn TypeScript in One Video [W3G4DuchKFY].webm",
      description: "",
      path: "C:\\Users\\Public\\Videos\\2026\\TypeScript Full Course 2026 - Learn TypeScript in One Video [W3G4DuchKFY].webm",
      extname: "webm",
      size: 1258775618,
      length: "05:30:04",
      date: "",
      authors: [""],
      deprecated: true,
      needApps: false,
      apps: [],
      needModules: false,
      modules: [],
      rating: 0,
      chapters: [
        {
          id: 1776127882751,
          title: "Introduction",
          time: "00:00:00",
        },
      ],
      keywords: [""],
    },
    {
      id: 1776019938355,
      file: "TypeScript in React - COMPLETE Tutorial (Crash Course) [TPACABQTHvM].webm",
      description: "",
      path: "C:\\Users\\Public\\Videos\\2026\\TypeScript in React - COMPLETE Tutorial (Crash Course) [TPACABQTHvM].webm",
      extname: "webm",
      size: 147926209,
      length: "00:53:21",
      date: "",
      authors: [""],
      deprecated: true,
      needApps: false,
      apps: [],
      needModules: false,
      modules: [],
      rating: 0,
      chapters: [
        {
          id: 1776127894438,
          title: "Introduction",
          time: "00:00:00",
        },
      ],
      keywords: [""],
    },
    {
      id: 1776019938356,
      file: "Vite Crash Course - Frontend Build Tool [do62-z3z6FM].webm",
      description: "",
      path: "C:\\Users\\Public\\Videos\\2026\\Vite Crash Course - Frontend Build Tool [do62-z3z6FM].webm",
      extname: "webm",
      size: 106575393,
      length: "00:40:14",
      date: "",
      authors: [""],
      deprecated: true,
      needApps: false,
      apps: [],
      needModules: false,
      modules: [],
      rating: 0,
      chapters: [
        {
          id: 1776127906686,
          title: "Introduction",
          time: "00:00:00",
        },
      ],
      keywords: [""],
    },
    {
      id: 1776975571854,
      file: "200 - Canvas Overview for Students-74677642.mp4",
      path: "C:\\Users\\Public\\Videos\\apps\\200 - Canvas Overview for Students-74677642.mp4",
      size: 53377870,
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
      deprecated: true,
      chapters: [
        {
          id: 1776975571855,
          title: "Introduction",
          time: "00:00:00",
          icon: "bi-bookmark"
        }
      ],
      keywords: []
    },
    {
      id: 1776975571856,
      file: "Learn Git In 15 Minutes-USjZcfj8yxE.mp4",
      path: "C:\\Users\\Public\\Videos\\apps\\Learn Git In 15 Minutes-USjZcfj8yxE.mp4",
      size: 60581257,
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
      deprecated: true,
      chapters: [
        {
          id: 1776975571857,
          title: "Introduction",
          time: "00:00:00",
          icon: "bi-bookmark"
        }
      ],
      keywords: []
    },
    {
      id: 1776975571858,
      file: "Learn Visual Studio Code in 7min (Official Beginner Tutorial)-B-s71n0dHUk.mp4",
      path: "C:\\Users\\Public\\Videos\\apps\\Learn Visual Studio Code in 7min (Official Beginner Tutorial)-B-s71n0dHUk.mp4",
      size: 25890287,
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
      deprecated: true,
      chapters: [
        {
          id: 1776975571859,
          title: "Introduction",
          time: "00:00:00",
          icon: "bi-bookmark"
        }
      ],
      keywords: []
    },
    {
      id: 1776975571860,
      file: "Personalize VS Code with Themes-HOShAQzOy4Q.mp4",
      path: "C:\\Users\\Public\\Videos\\apps\\Personalize VS Code with Themes-HOShAQzOy4Q.mp4",
      size: 6632248,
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
      deprecated: true,
      chapters: [
        {
          id: 1776975571861,
          title: "Introduction",
          time: "00:00:00",
          icon: "bi-bookmark"
        }
      ],
      keywords: []
    },
    {
      id: 1776975571862,
      file: "Using Git with Visual Studio Code (Official Beginner Tutorial)-i_23KUAEtUM.mp4",
      path: "C:\\Users\\Public\\Videos\\apps\\Using Git with Visual Studio Code (Official Beginner Tutorial)-i_23KUAEtUM.mp4",
      size: 25014640,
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
      deprecated: true,
      chapters: [
        {
          id: 17769755718563,
          title: "Introduction",
          time: "00:00:00",
          icon: "bi-bookmark"
        }
      ],
      keywords: []
    },
    {
      id: 1776975571864,
      file: "VS Code - Debugging-6cOsxaNC06c.mp4",
      path: "C:\\Users\\Public\\Videos\\apps\\VS Code - Debugging-6cOsxaNC06c.mp4",
      size: 16438500,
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
      deprecated: true,
      chapters: [
        {
          id: 1776975571865,
          title: "Introduction",
          time: "00:00:00",
          icon: "bi-bookmark"
        }
      ],
      keywords: []
    },
  ],
  requests: [
    {
      id: 1775765651000,
      file: "JavaScript Full Course",
      length: "6:57:08",
      date: "unknown",
      authors: ["Boot.Dev"],
      link: "",
      chapters: [],
      keywords: ["javascript"],
    },
  ],
  settings: {
    localMongoDbVideos: {
      mongo_uri: "mongodb://localhost:27017/videosLocalDb",
    },
    serverMongoDbVideos: {
      mongo_uri: "mongodb://192.168.1.29:3010/videosMasterDb",
    },
    app: {
      caReviewers: ['s385895'],
      showDeprecatedVideos: true,
    },
  },
};
const LocalStorageMod = (obj) => {
  let lso;
  switch (obj.action) {
    case "get":
      if (
        localStorage[obj.name] === null ||
        localStorage[obj.name] === undefined
      ) {
        localStorage.setItem(obj.name, JSON.stringify(obj.data));
      }
      lso = JSON.parse(localStorage[obj.name]);
      break;

    case "set":
      localStorage.setItem(obj.name, JSON.stringify(obj.data));
      lso = "localStorage.setItem completed successfully.";
      break;

    default:
      break;
  }
  return lso;
};
function addAppMod(id, type) {
  const video = getVideoData(id);
  let obj = {};
  if (type === "app") {
    obj.typeLabel = "App";
    obj.typePlaceholder = "Enter the app's name...";
    obj.versionPlaceholder = "Enter the apps's version number (e.g. 1.4.2)";
    obj.isAvailable = "Our version is compatible";
  } else {
    obj.typeLabel = "Module";
    obj.typePlaceholder = "Enter the module's name...";
    obj.versionPlaceholder = "Enter the modules's version number (e.g. 3.1.8)";
    obj.isAvailable = "Module is available";
  }
  dqi("divAddRequiredTitle").innerHTML = filenameTitle(video.file);
  dqi("divAddRequiredTitle").setAttribute("data-video-id", video.id);
  dqi("divAddRequiredTitle").setAttribute("data-video-type", type);
  dqi("spanObjAppModName").innerHTML = obj.typeLabel;
  dqi("inpObjAppModName").setAttribute("placeholder", obj.typePlaceholder);
  dqi("inpVideosVersion").setAttribute("placeholder", obj.versionPlaceholder);
  dqi("lblIsAvailable").innerHTML = obj.isAvailable;
}
function addChapter() {
  videoEl.pause();
  document.querySelector('#formChapter').reset();
  const timestamp = videoEl.currentTime.toString();
  const formattedTime = formatTime(timestamp);
  btnSubmitChapter.setAttribute("data-video-action", "add");
  document.querySelector(`#inpVideoTime`).value = formattedTime;
  document.querySelector("#inpVideoChapter").focus();
}
function addKeyValue2VideosData(arr, key, value) {
  if (!videosData) {
    videosData = LocalStorageMod({
      name: "videos",
      action: "get",
    });
  }
  videosData[arr].forEach((vid) => {
    vid[key] = value;
  });
  LocalStorageMod({ name: "videos", action: "set", data: videosData });
}
function addTableRow(video) {
  if (video.apps.length !== 0) {
    $("#tbodyApps").empty();
    for (const app of video.apps) {
      let available;
      if (app.versionAvailable === true) {
        available = "bi-check-circle";
      } else {
        available = "bi-x-circle";
      }
      const newRow = [
        ` <tr>`,
        `   <td>${app.name}</td>`,
        `   <td>${app.videoVersion}</td>`,
        `   <td class="bi ${available}"></td>`,
        `   <td class="bi bi-x-square text-danger pointer" onclick="deleteAppMod(${video.id},${app.id},'apps')"></td>`,
        ` </tr>`,
      ].join("");
      $("#tbodyApps").append(newRow);
    }
  }
  if (video.modules.length !== 0) {
    $("#tbodyMods").empty();
    for (const mod of video.modules) {
      let avail;
      if (mod.versionAvailable === true) {
        avail = "bi-check-circle";
      } else {
        avail = "bi-x-circle";
      }
      const newRow = [
        ` <tr>`,
        `   <td>${mod.name}</td>`,
        `   <td>${mod.videoVersion}</td>`,
        `   <td class="bi ${avail}"></td>`,
        `   <td class="bi bi-x-square text-danger pointer" onclick="deleteAppMod(${video.id},${mod.id},'modules')"></td>`,
        ` </tr>`,
      ].join("");
      $("#tbodyMods").append(newRow);
    }
  }
}
function addVideo2Watched() {
  const id = videoEl.getAttribute('data-video-id');
  const len = userVideoData.watched.length;
  if(len === 0) {
    userVideoData.watched.unshift(id);
  } else if(len === maxWatched) {
    userVideoData.watched.shift();
  } 
  const idx = _.indexOf(userVideoData.watched,id);
  if(idx !== -1) {
    userVideoData.watched.splice(idx,1);
  }
  userVideoData.watched.push(id);
  
  LocalStorageMod({
    name: "userVideoData",
    action: "set",
    data: userVideoData,  
  });
  buildWatchedMenu();
}
function buildSelect(str) {
  if (videosData === undefined) {
    videosData = JSON.parse(localStorage.getItem("videos"));
  }
  $("#selVideo").empty();
  $(`#selVideo`).append(
    `<option value="...">Select a video below</option>`
  );
  for (const vid of videosData.current) {
    if (!str || str === "All") {
      if (videosData.settings.app.showDeprecatedVideos) {
        $(`#selVideo`).append(
          `<option value="${vid.id}">${vid.file} - ${vid.length} - <span style="color:yellow">Stars(${vid.rating})</span></option>`
        );
      } else if (vid.deprecated) {
        $(`#selVideo`).append(
          `<option value="${vid.id}">${vid.file} - ${vid.length} - <span style="color:yellow">Stars(${vid.rating})</span></option>`
        );
      }
    } else {
      if (showDeprecatedVideos) {
        if (findVideoWords(vid, str) == true) {
          $(`#selVideo`).append(
            `<option value="${vid.id}">${vid.file} - ${vid.length} - <span style="color:yellow">Stars(${vid.rating})</span></option>`
          );
        }
      } else if (vid.deprecated) {
        if (findVideoWords(vid, str) == true) {
          $(`#selVideo`).append(
            `<option value="${vid.id}">${vid.file} - ${vid.length} - <span style="color:yellow">Stars(${vid.rating})</span></option>`
          );
        }
      }
    }
  }
}
function buildWatchedMenu() {
  const ulRecentlyWatched = document.querySelector("#ulRecentlyWatched");
  $(`#ulRecentlyWatched`).empty();
  let watched = userVideoData.watched;
  $(`#ulRecentlyWatched`).append(`<li><div class="dropdown-header py-1 small">Recently Watched</div></li>`);
  for(let i=watched.length-1;i>=0;i--) {
    const video = getVideoData(Number(watched[i]));
    const title = filenameTitle(video.file);
    const html = [
      `<li id="liRecentlyWatched-${video.id}" data-rw-name="${title}" data-rw-id="${video.id}">`,
      `  <a class="dropdown-item py-0 small bi bi-eye ms-3" href="#" onclick="loadVideo(${video.id})"> ${title}</a>`,
      `</li>`
    ].join('');
    $(`#ulRecentlyWatched`).append(html);
  };
  
  $(`#ulRecentlyWatched`).append(`<li><hr class="dropdown-divider my-1"></li>`);
  const resetDeleteHtml = [
    `<li>`,
    `  <div class="dropdown-header py-1 small">Reset Watched List</div>`,
    `</li>`,
    `<li id="li-recycleRecentAll" data-dropdown-name="Vite"><a class="dropdown-item py-0 small bi bi-recycle ms-3" onclick="deleteWatchedItems('list', 0)" href="#"> Recycle All</a></li>`,
    `<li id="li-deleteRecentFirst1" data-dropdown-name="Vite"><a class="dropdown-item py-0 small bi bi-1-circle ms-3" onclick="deleteWatchedItems('first',1)" href="#"> Delete First item in Recently Watched List</a></li>`,
    `<li id="li-deleteRecentFirst2" data-dropdown-name="Vite"><a class="dropdown-item py-0 small bi bi-1-circle ms-3" onclick="deleteWatchedItems('first',2)" href="#"> Delete First 2 items in Recently Watched List</a></li>`,
    `<li id="li-deleteRecentFirst5" data-dropdown-name="Vite"><a class="dropdown-item py-0 small bi bi-1-circle ms-3" onclick="deleteWatchedItems('first',5)" href="#"> Delete First 5 items in Recently Watched List</a></li>`,
    `<li id="li-deleteRecentLast1" data-dropdown-name="Vite"><a class="dropdown-item py-0 small bi bi-1-square ms-3" onclick="deleteWatchedItems('last',1)" href="#"> Delete Last item in Recently Watched List</a></li>`,
    `<li id="li-deleteRecentLast2" data-dropdown-name="Vite"><a class="dropdown-item py-0 small bi bi-2-square ms-3" onclick="deleteWatchedItems('last',2)" href="#"> Delete Last 2 items in Recently Watched List</a></li>`,
    `<li id="li-deleteRecentLast5" data-dropdown-name="Vite"><a class="dropdown-item py-0 small bi bi-5-square ms-3" onclick="deleteWatchedItems('last',5)" href="#"> Delete Last 5 items in Recently Watched List</a></li>`
  ].join('');
  $(`#ulRecentlyWatched`).append(resetDeleteHtml);
}
function convertUrl2Title() {
  let title=videoEl.currentSrc.replaceAll('%20', ' ');
  title = (videoEl.currentSrc.slice(title.lastIndexOf('/')+1)).replaceAll('%20', ' ');
  title=filenameTitle(title);
  return title;
}
function deleteChapter(videoId, chapterId) {
  const idx = _.findIndex(videosData.current, { id: videoId });
  const video = videosData.current[idx];
  const vidIdx = _.findIndex(video.chapters, { id: chapterId });
  _.remove(video.chapters, video.chapters[vidIdx]);
  loadChapters(video);
  LocalStorageMod({ name: "videos", action: "set", data: videosData });
}
function deleteAppMod(id, appModId, type) {
  const video = getVideoData(id);
  video[type].splice(_.findIndex(video[type], { id: appModId }), 1);
  if (video[type].length === 0) {
    if (type === "apps") {
      video.needApps = false;
    } else if (type === "modules") {
      video.needModules = false;
    }
  }
  updateVideo2VideosData(video);
  addTableRow(video);
}
function deleteWatchedItems(op, range) {
  let watched = userVideoData.watched;
  if(op === 'list') {
    userVideoData.watched=[];
  } else if(op === 'first') {
    for (let i = 0; i < range; i++) {
      userVideoData.watched.pop();
    }
  } else if(op === 'last') {
    for (let i = 0; i < range; i++) {
      userVideoData.watched.shift();
    }
  }
  // console.log(userVideoData.watched);
  LocalStorageMod({
    name: "userVideoData",
    action: "set",
    data: userVideoData,
  });
  buildWatchedMenu();
}
function editChapter(videoId, chapId) {
  const video = getVideoData(videoId);
  const chapIdx = _.findIndex(video.chapters, { id: chapId });
  const chapter = video.chapters[chapIdx];
  let name = "";
  switch (chapter.icon) {
    case "bi-bookmark":
      name = "default";
      break;

    case "bi-bookmark-check":
      name = "check";
      break;

    case "bi-bookmark-heart":
      name = "favorite";
      break;

    case "bi-bookmark-star":
      name = "important";
      break;

    case "bi-bookmark-plus":
      name = "install";
      break;

    case "bi-bookmark-x":
      name = "issue";
      break;
  }
  setSelectedIconRadio(name);

  btnSubmitChapter.setAttribute("data-video-action", "edit");
  btnSubmitChapter.setAttribute("data-video-chapId", chapId);
  document.querySelector(`#inpVideoChapter`).value = chapter.title;
  let chapterNotes = document.querySelector('#inpChapterNotes');
  
  if(video.chapters[chapIdx].notes !== '' && video.chapters[chapIdx].notes !== undefined) {
    chapterNotes.value = video.chapters[chapIdx].notes;
  }
  document.querySelector(`#inpVideoTime`).value = chapter.time;
}
function editVideoData(id) {
  let video = getVideoData(id);
  document.querySelector('#formEditVideoData').reset();
  $("#tbodyApps").empty();
  $("#tbodyMods").empty();
  video.needApps = video.apps.length === 0 ? false : true;
  video.needModules = video.modules.length === 0 ? false : true;
  const videoLength = formatTime(videoEl.duration);
  if (video.length === "" || video.length === "00:00:00" || video.length.includes("NaN")) {
    video.length = videoLength;
    setVideoData(video);
  }
  $(`#divEditVideoTitle`).text(video.file);

  $(`#inpDesc`).attr("value", video.description);
  if (video.deprecated === true) {
    document.querySelector("#inpShowVideo").checked = true;
  } else {
    document.querySelector("#inpShowVideo").checked = false;
  }
  $(`#inpDate`).attr("value", video.date);
  $(`#inpLength`).attr("value", video.length);
  let keywords = $(`#inpKeywords`).attr("value", video.keywords.join());
  if (!keywords === "") {
    $(`#inpKeywords`).attr("value", keywords);
  }

  let authors = $(`#inpAuthors`).attr("value", video.authors.join());
  if (!authors === "") {
    $(`#inpAuthors`).attr("value", authors);
  }
  if (video.notes !== undefined) {
    dqi("taNotes").value = video.notes;
  }
  inpRating.value=video.rating;
  spanRatingValue.innerHTML = inpRating.value;

  dqi("spanAddApp").setAttribute("data-video-id", video.id);
  if (video.needApps === true) {
    dqi("inpAppsRequired").checked = true;
    let appsReqChecked = dqi("inpAppsRequired").checked;
    if (appsReqChecked === true) {
      $("#spanAddApp").removeClass("d-none");
      $("#divAppsRequired").removeClass("d-none");
    } else {
      $("#spanAddApp").addClass("d-none");
      $("#divAppsRequired").addClass("d-none");
    }
    addTableRow(video);
  }
  dqi("spanAddMod").setAttribute("data-video-id", video.id);
  if (video.needModules === true) {
    dqi("inpModsRequired").checked = true;
    let modsReqChecked = dqi("inpModsRequired").checked;
    if (modsReqChecked === true) {
      $("#spanAddMod").removeClass("d-none");
      $("#divModsRequired").removeClass("d-none");
    } else {
      $("#spanAddMod").addClass("d-none");
      $("#divModsRequired").addClass("d-none");
    }
    addTableRow(video);
  }

  $("#btnSubmitEditedVideoData").attr("data-video-id", video.id);
}
function editSettings() {
  if (!videosData) {
    videosData = LocalStorageMod({
      name: "videos",
      action: "get",
    });
  }
  document.querySelector("#inpShowDeprecatedVideos").checked =
    videosData.settings.app.showDeprecatedVideos;
}
function filenameTitle(title) {
  if (title.includes("[")) {
    return title.slice(0, title.indexOf("[")).trim();
  } else if (title.includes(".")) {
    return title.slice(0, title.lastIndexOf(".")).trim();
  }
}
function findVideoWords(video, str) {
  let result = false, keywords=[], words=[];
  str=spaceAfterCapitalized(str.trim());
  str = str.toLowerCase();
  switch (str) {
    case "java script":
      words = ["javascript"];
      break;
      
    case "material ui":
      words = ["material ui"];
      break;
      
    case "type script":
      words = ["typescript"];
      break;
        
    case "visual studio code":
      words = ["visual studio code", "vsc", "vs code"];
      break;
  
    default:
      words = [str];
      break;
  }
  video.keywords.forEach(item => {
    if(item !== '') {
      keywords.push(item.toLowerCase().trim());
    }
  });
  words.forEach(word => {
    if(video.file.toLowerCase().includes(word)) result=true
  });

  if(keywords.length !== 0) {
    keywords.forEach(item => {
      words.forEach(word => {
        if(item !== '' && item.includes(word)) result=true
      });
    });
  }
  return result;
}
function formatTime(timestamp) {
  const seconds = Math.floor(timestamp);
  const milliseconds = Math.round((timestamp - seconds) * 1000); // Get milliseconds to handle fractional seconds

  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const remainingSeconds = seconds % 60;

  const formattedHours = String(hours).padStart(2, "0");
  const formattedMinutes = String(minutes).padStart(2, "0");
  const formattedSeconds = String(remainingSeconds).padStart(2, "0");

  return `${formattedHours}:${formattedMinutes}:${formattedSeconds}`;
}
function getSelectedIcon() {
  const radioButtons = document.querySelectorAll(
    'input[name="inpRadioBookmark"]'
  );
  let icon;
  radioButtons.forEach((radio) => {
    if (radio.checked) {
      icon = radio.getAttribute("data-video-icon");
    }
  });
  return icon;
}
function getVideoData(id) {
  return _.find(videosData.current, { id: id });
}
function loadChapters(video) {
  $("#divVideoChapters").empty();
  let chapIcon,chapIconColor;
  _.sortBy(video.chapters, "time");
  for (const chapter of video.chapters) {
    if (!chapter.icon) {
      chapter.icon = "bi-bookmark";
      chapIcon = chapter.icon;
      chapIconColor = "text-secondary";
    } else {
      chapIcon = chapter.icon;
      switch (chapIcon) {
        case "bi-bookmark":
          chapIconColor = "text-secondary";
          break;
    
        case "bi-bookmark-check":
          chapIconColor = "text-success";
          break;
    
        case "bi-bookmark-heart":
          chapIconColor = "text-danger";
          break;
    
        case "bi-bookmark-star":
          chapIconColor = "text-warning";
          break;
    
        case "bi-bookmark-plus":
          chapIconColor = "text-info";
          break;
    
        case "bi-bookmark-x":
          chapIconColor = "text-primary";
          break;
    
        case "bi-pause-circle":
          chapIconColor = "text-cyan";
          break;
      }
    }
    const chapLink = [
      `  <div id="divChapterRow-${chapter.id}" class="row g-0">`,
      `    <div class="col-sm-10dot5 px-0">`,
      `      <div id="divChapterText-${chapter.id}" class="list-group-item border-0 py-0 px-1 bg-transparent text-secondary pe-0 small"`,
      `        style="cursor:pointer;" onclick="seekToTime('${chapter.time}')"><span class="bi ${chapIcon} me-1 ${chapIconColor} fs-6"></span>${chapter.title} - ${chapter.time}`,
      `      </div>`,
      `    </div>`,
      `    <div class="col-sm-1 d-inline-flex">`,
      `      <div class="list-group-item border-0 py-0 bg-transparent text-secondary bi bi-pencil-square small px-0 me-2 pointer"`,
      `         data-bs-toggle="offcanvas" data-bs-target="#setChapter" onclick="editChapter(${video.id},${chapter.id})"></div>`,
      `      <div class="list-group-item border-0 py-0 bg-transparent text-secondary bi bi-x-circle small px-0 pointer"`,
      `        onclick="deleteChapter(${video.id},${chapter.id})">`,
      `      <div>`
    ].join("");
    $("#divVideoChapters").append(chapLink);
  }
}
function loadVideo(id) {
  const video = _.find(videosData.current, { id: id });
  $(`#liVideoTitle`).empty().html(filenameTitle(video.file));
  setRating(video.rating);
  let srcPath=video.path;
  let srcArr=srcPath.split('\\');
  srcArr=srcArr.slice(srcArr.indexOf('Videos')+1);
  let str='';
  for(let i=0;i<srcArr.length;i++){
    str+=`/${srcArr[i]}`;
  }
  const src = `http://localhost:3210/videos${str}`;
  // const src = `http://localhost:3210${str}`;
  // original below
  // const src = `http://localhost:3210/videos/${video.file}`;
  $("#sourceVideo").attr("src", src).attr("type", `video/${video.extname}`);
  $("#video").attr("data-video-id", id);
  document.getElementById("video").load();
  loadChapters(video);
}
function seekToTime(timeString) {
  const [hours, minutes, seconds] = timeString.split(":").map(Number);
  // Convert to seconds (26:05 = 26 * 60 + 5 = 1565 seconds)
  const totalSeconds = hours * 3600 + minutes * 60 + seconds;
  // Seek to the time (this may not work perfectly on all browsers)
  videoEl.currentTime = totalSeconds;
}
function setFile(x) {
  fs.writeFileSync("../data/videos.json", JSON.stringify(videos.data, null, 2));
}
function setPausedChapter() {
  videoEl.pause();
  const id = Number($("#video").attr("data-video-id"));
  const video = _.find(videosData.current, { id: id });
  const title = "Paused at last watched point.";
  const time = formatTime(videoEl.currentTime);
  const chapter = {
    id: Date.now(),
    title: title,
    time: time,
    icon: "bi-pause-circle",
  };
  video.chapters.push(chapter);
  video.chapters = _.sortBy(video.chapters, "time");
  const idx = _.findIndex(videosData.current, { id: id });
  videosData.current[idx] = video;
  LocalStorageMod({ name: "videos", action: "set", data: videosData });
  loadChapters(video);
}
function setSelectedIconRadio(str) {
  const radioButtons = document.querySelectorAll(
    'input[name="inpRadioBookmark"]'
  );
  radioButtons.forEach((radio) => {
    let iconName = radio.getAttribute("data-video-icon");
    if (iconName === str) {
      radio.checked = true;
    }
  });
}
function setRating(stars) {
  $(`#divRating`).empty();
  let videoStars;
  switch (String(stars)) {
    case "0":
      videoStars = [
        `<div id="liVideoRating1" class="nav-item ps-1 bi bi-star text-warning"></div>`,
        `<div id="liVideoRating2" class="nav-item ps-1 bi bi-star text-warning"></div>`,
        `<div id="liVideoRating3" class="nav-item ps-1 bi bi-star text-warning"></div>`,
        `<div id="liVideoRating4" class="nav-item ps-1 bi bi-star text-warning"></div>`,
        `<div id="liVideoRating5" class="nav-item ps-1 bi bi-star text-warning"></div>`
      ].join("");
      break;
    case "0.5":
      videoStars = [
        `<div id="liVideoRating1" class="nav-item ps-1 bi bi-star-half text-warning"></div>`,
        `<div id="liVideoRating2" class="nav-item ps-1 bi bi-star text-warning"></div>`,
        `<div id="liVideoRating3" class="nav-item ps-1 bi bi-star text-warning"></div>`,
        `<div id="liVideoRating4" class="nav-item ps-1 bi bi-star text-warning"></div>`,
        `<div id="liVideoRating5" class="nav-item ps-1 bi bi-star text-warning"></div>`
      ].join("");
      break;
    case "1":
      videoStars = [
        `<div id="liVideoRating1" class="nav-item ps-1 bi bi-star-fill text-warning"></div>`,
        `<div id="liVideoRating2" class="nav-item ps-1 bi bi-star text-warning"></div>`,
        `<div id="liVideoRating3" class="nav-item ps-1 bi bi-star text-warning"></div>`,
        `<div id="liVideoRating4" class="nav-item ps-1 bi bi-star text-warning"></div>`,
        `<div id="liVideoRating5" class="nav-item ps-1 bi bi-star text-warning"></div>`
      ].join("");
      break;
    case "1.5":
      videoStars = [
        `<div id="liVideoRating1" class="nav-item ps-1 bi bi-star-fill text-warning"></div>`,
        `<div id="liVideoRating2" class="nav-item ps-1 bi bi-star-half text-warning"></div>`,
        `<div id="liVideoRating3" class="nav-item ps-1 bi bi-star text-warning"></div>`,
        `<div id="liVideoRating4" class="nav-item ps-1 bi bi-star text-warning"></div>`,
        `<div id="liVideoRating5" class="nav-item ps-1 bi bi-star text-warning"></div>`
      ].join("");
      break;
    case "2":
      videoStars = [
        `<div id="liVideoRating1" class="nav-item ps-1 bi bi-star-fill text-warning"></div>`,
        `<div id="liVideoRating2" class="nav-item ps-1 bi bi-star-fill text-warning"></div>`,
        `<div id="liVideoRating3" class="nav-item ps-1 bi bi-star text-warning"></div>`,
        `<div id="liVideoRating4" class="nav-item ps-1 bi bi-star text-warning"></div>`,
        `<div id="liVideoRating5" class="nav-item ps-1 bi bi-star text-warning"></div>`
      ].join("");
      break;
    case "2.5":
      videoStars = [
        `<div id="liVideoRating1" class="nav-item ps-1 bi bi-star-fill text-warning"></div>`,
        `<div id="liVideoRating2" class="nav-item ps-1 bi bi-star-fill text-warning"></div>`,
        `<div id="liVideoRating3" class="nav-item ps-1 bi bi-star-half text-warning"></div>`,
        `<div id="liVideoRating4" class="nav-item ps-1 bi bi-star text-warning"></div>`,
        `<div id="liVideoRating5" class="nav-item ps-1 bi bi-star text-warning"></div>`
      ].join("");
      break;
    case "3":
      videoStars = [
        `<div id="liVideoRating1" class="nav-item ps-1 bi bi-star-fill text-warning"></div>`,
        `<div id="liVideoRating2" class="nav-item ps-1 bi bi-star-fill text-warning"></div>`,
        `<div id="liVideoRating3" class="nav-item ps-1 bi bi-star-fill text-warning"></div>`,
        `<div id="liVideoRating4" class="nav-item ps-1 bi bi-star text-warning"></div>`,
        `<div id="liVideoRating5" class="nav-item ps-1 bi bi-star text-warning"></div>`
      ].join("");
      break;
    case "3.5":
      videoStars = [
        `<div id="liVideoRating1" class="nav-item ps-1 bi bi-star-fill text-warning"></div>`,
        `<div id="liVideoRating2" class="nav-item ps-1 bi bi-star-fill text-warning"></div>`,
        `<div id="liVideoRating3" class="nav-item ps-1 bi bi-star-fill text-warning"></div>`,
        `<div id="liVideoRating4" class="nav-item ps-1 bi bi-star-half text-warning"></div>`,
        `<div id="liVideoRating5" class="nav-item ps-1 bi bi-star text-warning"></div>`
      ].join("");
      break;
    case "4":
      videoStars = [
        `<div id="liVideoRating1" class="nav-item ps-1 bi bi-star-fill text-warning"></div>`,
        `<div id="liVideoRating2" class="nav-item ps-1 bi bi-star-fill text-warning"></div>`,
        `<div id="liVideoRating3" class="nav-item ps-1 bi bi-star-fill text-warning"></div>`,
        `<div id="liVideoRating4" class="nav-item ps-1 bi bi-star-fill text-warning"></div>`,
        `<div id="liVideoRating5" class="nav-item ps-1 bi bi-star text-warning"></div>`
      ].join("");
      break;
    case "4.5":
      videoStars = [
        `<div id="liVideoRating1" class="nav-item ps-1 bi bi-star-fill text-warning"></div>`,
        `<div id="liVideoRating2" class="nav-item ps-1 bi bi-star-fill text-warning"></div>`,
        `<div id="liVideoRating3" class="nav-item ps-1 bi bi-star-fill text-warning"></div>`,
        `<div id="liVideoRating4" class="nav-item ps-1 bi bi-star-fill text-warning"></div>`,
        `<div id="liVideoRating5" class="nav-item ps-1 bi bi-star-half text-warning"></div>`
      ].join("");
      break;
    case "5":
      videoStars = [
        `<div id="liVideoRating1" class="nav-item ps-1 bi bi-star-fill text-warning"></div>`,
        `<div id="liVideoRating2" class="nav-item ps-1 bi bi-star-fill text-warning"></div>`,
        `<div id="liVideoRating3" class="nav-item ps-1 bi bi-star-fill text-warning"></div>`,
        `<div id="liVideoRating4" class="nav-item ps-1 bi bi-star-fill text-warning"></div>`,
        `<div id="liVideoRating5" class="nav-item ps-1 bi bi-star-fill text-warning"></div>`,
      ].join("");
      break;
    default:  
      videoStars = [
        `<div id="liVideoRating1" class="nav-item ps-1 bi bi-star text-warning"></div>`,
        `<div id="liVideoRating2" class="nav-item ps-1 bi bi-star text-warning"></div>`,
        `<div id="liVideoRating3" class="nav-item ps-1 bi bi-star text-warning"></div>`,
        `<div id="liVideoRating4" class="nav-item ps-1 bi bi-star text-warning"></div>`,
        `<div id="liVideoRating5" class="nav-item ps-1 bi bi-star text-warning"></div>`,
      ].join("");
      break;
  }
  $(`#divRating`).append(videoStars);
  // for (let i = stars; i > 0; i--) {
  //   if(i !== 0.5) {
  //     $(`#divRating`).append(`<li id="liVideoRating${i}" class="nav-item ps-1 bi bi-star-fill text-warning"></li>`);
  //   } else {
  //     $(`#divRating`).append(`<li id="liVideoRating${i}" class="nav-item ps-1 bi bi-star-half text-warning"></li>`)
  //   }
  // }
  // for (let i = 1; i <= 5; i++) {
  //   if(i !== 0.5) {
  //     $(`#divRating`).append(`<li id="liVideoRating${i}" class="nav-item ps-1 bi bi-star-fill text-warning"></li>`);
  //   } else if(i !== 0.5){
  //     $(`#divRating`).append(`<li id="liVideoRating${i}" class="nav-item ps-1 bi bi-star-half text-warning"></li>`)
  //   }
  // }
}
function setUrl(path){
  // `http://localhost:3210/videos/${video.file}`;
  let url = `http://localhost:3210/videos/`;
  // let ;
  // let dirs=`${pathObj.dir.replace('C:\\Users\\Public\\Videos\\','')}`;
  // dirs=dirs.replaceAll('\\','/');
  // url+=`${dirs}/${pathObj.base}`;
  // return url;
}
function setVideoData(video) {
  const idx = _.findIndex(videosData.current, { id: video.id });
  video.deprecated = dqi(`inpShowVideo`).checked;
  video.description = dqi(`inpDesc`).value;
  video.date = dqi(`inpDate`).value;
  const keywords = dqi(`inpKeywords`).value;
  let arrKeywords = keywords.split(",");
  video.keywords = arrKeywords;
  const authors = dqi(`inpAuthors`).value;
  let arrAuthors = authors.split(",");
  video.rating = dqi(`inpRating`).value;
  video.authors = arrAuthors;
  video.needApps = dqi("inpAppsRequired").checked;
  video.needModules = dqi("inpModsRequired").checked;
  video.notes = dqi("taNotes").value;
  videosData.current[idx] = video;
  LocalStorageMod({ name: "videos", action: "set", data: videosData });
  buildSelect();
}
function spaceAfterCapitalized(str) {
  // Check if the input is a string and not empty
  if (typeof str !== 'string' || str.trim() === '') {
    return str; // Return the original value if it's not a valid string
  }

  let result = str.charAt(0); // Start with the first character
  for (let i = 1; i < str.length; i++) {
    if (str[i] === str[i].toUpperCase() && str[i-1] !== str[i-1].toUpperCase()) {
      result += " ";
    }
    result += str[i];
  }
  return result;
}
function submitChapter() {
  const id = Number($("#video").attr("data-video-id"));
  const video = _.find(videosData.current, { id: id });
  const title = document.getElementById("inpVideoChapter").value;
  const time = document.getElementById("inpVideoTime").value;
  const chapterNotes = document.getElementById('inpChapterNotes').value;
  const chapIdx = _.findIndex(video.chapters, {
    id: Number(btnSubmitChapter.getAttribute("data-video-chapId")),
  });
  let iconName = getSelectedIcon();
  let icon, iconColor;
  switch (iconName) {
    case "default":
      icon = "bi-bookmark";
      iconColor = "text-secondary";
      break;

    case "check":
      icon = "bi-bookmark-check";
      iconColor = "text-success";
      break;

    case "favorite":
      icon = "bi-bookmark-heart";
      iconColor = "text-danger";
      break;

    case "important":
      icon = "bi-bookmark-star";
      iconColor = "text-warning";
      break;

    case "install":
      icon = "bi-bookmark-plus";
      iconColor = "text-info";
      break;

    case "issue":
      icon = "bi-bookmark-x";
      iconColor = "text-primary";
      break;
  }

  const chapter = {
    id: Date.now(),
    icon: icon,
    iconColor: iconColor,
    title: title,
    time: time,
  };
  if (chapterNotes !=='' && chapterNotes !== undefined) {
    chapter.notes =  chapterNotes;
  }

  let notes = document.querySelector('#inpChapterNotes');
  if(notes.value !== '') chapter.notes = notes.value;
  const action = btnSubmitChapter.getAttribute("data-video-action");
  if (action === "edit") {
    video.chapters[chapIdx] = chapter;
  } else {
    video.chapters.push(chapter);
  }

  video.chapters = _.sortBy(video.chapters, "time");
  const idx = _.findIndex(videosData.current, { id: id });
  videosData.current[idx] = video;
  LocalStorageMod({ name: "videos", action: "set", data: videosData });
  loadChapters(video);
}
function submitSettings() {
  if (!videosData) {
    videosData = LocalStorageMod({
      name: "videos",
      action: "get",
    });
  }
  videosData.settings.app.showDeprecatedVideos = document.querySelector(
    "#inpShowDeprecatedVideos"
  ).checked;
  showDeprecatedVideos = videosData.settings.app.showDeprecatedVideos;
  LocalStorageMod({
    name: "videos",
    action: "set",
    data: videosData,
  });
  buildSelect();
}
function updateVideo2VideosData(video) {
  const idx = _.findIndex(videosData.current, { id: video.id });
  videosData.current[idx] = video;
  LocalStorageMod({ name: "videos", action: "set", data: videosData });
}
function init() {
  videosData = LocalStorageMod({
    name: "videos",
    action: "get",
    data: initialVideosData,
  });
  userVideoData = LocalStorageMod({
    name: "userVideoData",
    action: "get",
    data: initialUserVideoData,
  });
  showDeprecatedVideos = videosData.settings.app.showDeprecatedVideos;
  buildSelect();
  buildWatchedMenu();
}
function setIcons() {
  for (const video of videosData.current) {
    for (const chapter of video.chapters) {
      if (chapter.icon.includes("bi bi-")) {
        const newIcon = chapter.icon.replace("bi ", "");
        // console.log(`${chapter.icon} to ${newIcon}`);
        chapter.icon = newIcon;
      }
    }
  }
  localStorage.setItem("videos", JSON.stringify(videosData));
}

// videoEl.addEventListener('play', () => {
//   addVideo2Watched();
//   currentTime = formatTime(videoEl.currentTime);
//   const src = videoEl.currentSrc.slice(videoEl.currentSrc.lastIndexOf('/')+1, videoEl.currentSrc.lastIndexOf('.')).replaceAll('%20', ' ');
//   console.log(`Video ${src} started. Current time: ${currentTime}`);
// });

// videoEl.addEventListener('pause', () => {
//   currentTime = formatTime(videoEl.currentTime);
//   const src = videoEl.currentSrc.slice(videoEl.currentSrc.lastIndexOf('/')+1, videoEl.currentSrc.lastIndexOf('.')).replaceAll('%20', ' ');
//   console.log(`Video ${src} paused. Current time: ${currentTime}`);
// });

// videoEl.addEventListener('playing', () => {
//   // This event fires when the video starts playing, even if it was already paused
//   currentTime = formatTime(videoEl.currentTime);
//   const src = videoEl.currentSrc.slice(videoEl.currentSrc.lastIndexOf('/')+1, videoEl.currentSrc.lastIndexOf('.')).replaceAll('%20', ' ');
//   console.log(`Video ${src} started playing. Current time: ${currentTime}`);
// });

// videoEl.addEventListener('ended', () => {
//   currentTime = formatTime(videoEl.currentTime);
//   const src = videoEl.currentSrc.slice(videoEl.currentSrc.lastIndexOf('/')+1, videoEl.currentSrc.lastIndexOf('.')).replaceAll('%20', ' ');
//   console.log(`Video ${src} ended. Current time: ${currentTime}`);
// });

// videoEl.addEventListener('volumechange', () => {
//   currentTime = formatTime(videoEl.currentTime);
//   const src = videoEl.currentSrc.slice(videoEl.currentSrc.lastIndexOf('/')+1, videoEl.currentSrc.lastIndexOf('.')).replaceAll('%20', ' ');
//   console.log(`Video  ${src} volume changed. Current time: ${currentTime}`);
// });

// videoEl.addEventListener('resize', () => {
//     currentTime = formatTime(videoEl.currentTime);
//     const src = videoEl.currentSrc.slice(videoEl.currentSrc.lastIndexOf('/')+1, videoEl.currentSrc.lastIndexOf('.')).replaceAll('%20', ' ');
//     console.log(`Video ${src} resized. Current time: ${currentTime}`);
// });

// function monitorVideoTime(videoElement) {
//   let currentTime = 0; // Initialize currentTime

//   // Add event listeners to handle video changes
//   videoElement.addEventListener('pause', () => {
//     currentTime = videoElement.currentTime;
//     const src = videoEl.currentSrc.slice(videoEl.currentSrc.lastIndexOf('/')+1, videoEl.currentSrc.lastIndexOf('.')).replaceAll('%20', ' ');
//     console.log(`Video ${src} paused. Current time: ${currentTime}`);
//   });

//   videoElement.addEventListener('play', () => {
//     addVideo2Watched();
//     currentTime = videoElement.currentTime;
//     const src = videoEl.currentSrc.slice(videoEl.currentSrc.lastIndexOf('/')+1, videoEl.currentSrc.lastIndexOf('.')).replaceAll('%20', ' ');
//     console.log(`Video ${src} started. Current time: ${currentTime}`);
//   });

//   videoElement.addEventListener('playing', () => {
//     // This event fires when the video starts playing, even if it was already paused
//     currentTime = videoElement.currentTime;
//     const src = videoEl.currentSrc.slice(videoEl.currentSrc.lastIndexOf('/')+1, videoEl.currentSrc.lastIndexOf('.')).replaceAll('%20', ' ');
//     console.log(`Video ${src} started playing. Current time: ${currentTime}`);
//   });


//   videoElement.addEventListener('ended', () => {
//     currentTime = videoElement.currentTime;
//     const src = videoEl.currentSrc.slice(videoEl.currentSrc.lastIndexOf('/')+1, videoEl.currentSrc.lastIndexOf('.')).replaceAll('%20', ' ');
//     console.log(`Video ${src} ended. Current time: ${currentTime}`);
//   });

//   videoElement.addEventListener('volumechange', () => {
//     currentTime = videoElement.currentTime;
//     const src = videoEl.currentSrc.slice(videoEl.currentSrc.lastIndexOf('/')+1, videoEl.currentSrc.lastIndexOf('.')).replaceAll('%20', ' ');
//     console.log(`Video  ${src} volume changed. Current time: ${currentTime}`);
//   });

//   videoElement.addEventListener('resize', () => {
//       currentTime = videoElement.currentTime;
//       const src = videoEl.currentSrc.slice(videoEl.currentSrc.lastIndexOf('/')+1, videoEl.currentSrc.lastIndexOf('.')).replaceAll('%20', ' ');
//       console.log(`Video ${src} resized. Current time: ${currentTime}`);
//   });

//   // Optional: Add a function to get the current time whenever called
//   videoElement.getVideoTime = () => {
//       return currentTime;
//   }
// }

// monitorVideoTime(videoEl, videoSrc);

// // To get the current time at any point:
// // console.log("Current Time:", myVideo.getVideoTime());
