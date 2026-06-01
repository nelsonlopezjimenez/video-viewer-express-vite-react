// import lsOps from '../js/lsOps.mjs';
// import fs from 'fs';
// Path to the backup file
const path = "../../data";

let maxWatched = 15,
  powerUser = false,
  showDeprecatedVideos,
  userVideoData,
  videosData;
const addAppModClose = document.querySelectorAll(
  '[id="btnCancelAddAppMod1"], [id="btnCancelAddAppMod2"]'
);

document.addEventListener("DOMContentLoaded", function () {
  console.log("DOM fully loaded!");
  init();
});

// Apps dropdown eventListeners
document.getElementById("btnAll").addEventListener("click", async () => {
  buildSelect(
    document.getElementById("btnAll").getAttribute("data-dropdown-name")
  );
});
document.getElementById("li-Canvas").addEventListener("click", async () => {
  buildSelect(
    document.getElementById("li-Canvas").getAttribute("data-dropdown-name")
  );
});
document.getElementById("li-React").addEventListener("click", async () => {
  buildSelect(
    document.getElementById("li-React").getAttribute("data-dropdown-name")
  );
});
document.getElementById("li-Vsc").addEventListener("click", async () => {
  buildSelect(
    document.getElementById("li-Vsc").getAttribute("data-dropdown-name")
  );
});
document.getElementById("li-NodeJs").addEventListener("click", async () => {
  buildSelect(
    document.getElementById("li-NodeJs").getAttribute("data-dropdown-name")
  );
});
document.getElementById("li-Git").addEventListener("click", async () => {
  buildSelect(
    document.getElementById("li-Git").getAttribute("data-dropdown-name")
  );
});
document.getElementById("li-Express").addEventListener("click", async () => {
  buildSelect(
    document.getElementById("li-Express").getAttribute("data-dropdown-name")
  );
});
document.getElementById("li-Mongodb").addEventListener("click", async () => {
  buildSelect(
    document.getElementById("li-Mongodb").getAttribute("data-dropdown-name")
  );
});
document.getElementById("li-Css").addEventListener("click", async () => {
  buildSelect(
    document.getElementById("li-Css").getAttribute("data-dropdown-name")
  );
});
document.getElementById("li-Html").addEventListener("click", async () => {
  buildSelect(
    document.getElementById("li-Html").getAttribute("data-dropdown-name")
  );
});
document.getElementById("li-JavaScript").addEventListener("click", async () => {
  buildSelect(
    document.getElementById("li-JavaScript").getAttribute("data-dropdown-name")
  );
});
document.getElementById("li-TypeScript").addEventListener("click", async () => {
  buildSelect(
    document.getElementById("li-TypeScript").getAttribute("data-dropdown-name")
  );
});
document.getElementById("li-Vite").addEventListener("click", async () => {
  buildSelect(
    document.getElementById("li-Vite").getAttribute("data-dropdown-name")
  );
});
document.getElementById("li-MaterialUi").addEventListener("click", async () => {
  buildSelect(
    document.getElementById("li-MaterialUi").getAttribute("data-dropdown-name")
  );
});
document.getElementById("li-Tailwind").addEventListener("click", async () => {
  buildSelect(
    document.getElementById("li-Tailwind").getAttribute("data-dropdown-name")
  );
});

const btnEditVideoData = document.getElementById("btnEditVideoData");
const btnPause = document.getElementById("btnPause");
const btnSetChapter = document.getElementById("btnSetChapter");
const btnSettings = document.getElementById("btnSettings");
const btnSkipBack30 = document.getElementById("btnSkipBack30");
const btnSkipBack10 = document.getElementById("btnSkipBack10");
const btnSkipFwd10 = document.getElementById("btnSkipFwd10");
const btnSkipFwd30 = document.getElementById("btnSkipFwd30");
const btnSubmitChapter = document.getElementById("btnSubmitChapter");
const btnSubmitSettings = document.getElementById("btnSubmitSettings");
const btnSubmitAddAppMod = document.getElementById("btnSubmitAddAppMod");
const btnSubmitEditedVideoData = document.getElementById(
  "btnSubmitEditedVideoData"
);

const inpAuthors = document.getElementById("inpAuthors");
const inpAppsRequired = document.getElementById("inpAppsRequired");
const inpModsRequired = document.getElementById("inpModsRequired");
const inpSearch = document.getElementById("inpSearch");
const inpShowDeprecatedVideos = document.getElementById(
  "inpShowDeprecatedVideos"
);
const inpShowVideo = document.getElementById("inpShowVideo");
const inpPlaybackRate = document.getElementById("inpPlaybackRate");
const inpRating = document.getElementById("inpRating");

const spanAddApp = document.getElementById("spanAddApp");
const spanAddMod = document.getElementById("spanAddMod");
const spanPlaybackRate = document.getElementById("spanPlaybackRate");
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
btnSkipBack30.addEventListener("click", function () {
  const currentPlaybackTime = videoEl.currentTime;
  const rewindTime = currentPlaybackTime - 30;
  if (rewindTime < 0) {
    rewindTime = 0;
  }
  videoEl.currentTime = rewindTime;
});
btnSkipBack10.addEventListener("click", function () {
  const currentPlaybackTime = videoEl.currentTime;
  const rewindTime = currentPlaybackTime - 10;
  if (rewindTime < 0) {
    rewindTime = 0;
  }
  videoEl.currentTime = rewindTime;
});
btnSkipFwd10.addEventListener("click", function () {
  const currentPlaybackTime = videoEl.currentTime;
  const forwardTime = currentPlaybackTime + 10;
  if (forwardTime < 0) {
    forwardTime = 0;
  }
  videoEl.currentTime = forwardTime;
});
btnSkipFwd30.addEventListener("click", function () {
  const currentPlaybackTime = videoEl.currentTime;
  const forwardTime = currentPlaybackTime + 30;
  if (forwardTime < 0) {
    forwardTime = 0;
  }
  videoEl.currentTime = forwardTime;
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
inpPlaybackRate.addEventListener("change", async () => {
  const playbackRate = inpPlaybackRate.value;
  userVideoData.settings.playbackRate;
  spanPlaybackRate.innerHTML = playbackRate;
});
inpRating.addEventListener("input", async () => {
  spanRatingValue.innerHTML = inpRating.value;
  setRating(inpRating.value);
});
inpSearch.addEventListener("keyup", function () {
  let val = document.querySelector("#inpSearch").value;
  if (val.length >= 3) {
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
  if (videoEl.currentSrc !== "" && !videoEl.paused) {
    let src = videoEl.currentSrc
      .slice(
        videoEl.currentSrc.lastIndexOf("/") + 1,
        videoEl.currentSrc.lastIndexOf(".")
      )
      .replaceAll("%20", " ");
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
  chapters: [],
  favorites: [],
  settings: {
    playbackRate: 1,
  },
  user: {
    lastName: "",
    firstName: "",
    logonAcct: "",
  },
  watched: [],
};
//! Initial Video Data
let initialVideosData = {
  current: [
    {
      id: 1776975571854,
      file: "200 - Canvas Overview for Students-74677642.mp4",
      path: "C:\\Videos\\apps\\200 - Canvas Overview for Students-74677642.mp4",
      size: 53377870,
      length: "00:04:20",
      deprecated: false,
      date: "",
      description: "",
      authors: [""],
      needApps: false,
      apps: [],
      needModules: false,
      modules: [],
      rating: "0",
      notes: "",
      chapters: [
        {
          id: 1776975571855,
          title: "Introduction",
          time: "00:00:00",
          icon: "bi-bookmark",
        },
      ],
      keywords: [""],
      extname: "mp4",
    },
    {
      id: 1776019938336,
      file: "Data Structure and Algorithm Patterns for LeetCode Interviews - Tutorial [Z_c4byLrNBU].webm",
      description: "",
      path: "C:\\Videos\\2026\\Data Structure and Algorithm Patterns for LeetCode Interviews - Tutorial [Z_c4byLrNBU].webm",
      extname: "webm",
      size: 126209922,
      length: "01:15:02",
      deprecated: true,
      date: "",
      authors: [""],
      needApps: false,
      apps: [],
      needModules: false,
      modules: [],
      rating: "0",
      chapters: [
        {
          id: 1777344439920,
          title: "Introduction",
          time: "00:00:00",
          icon: "bi-bookmark",
          notes: "Jim was here.",
        },
      ],
      keywords: ["JavaScript", " Big O Notation", " Hash Maps"],
      notes: "",
    },
    {
      id: 1776019938337,
      file: "ES6 Tutorial - Learn Modern JavaScript in 1 Hour [NCwa_xi0Uuc].webm",
      description: "Essential JavaScript for React",
      path: "C:\\Videos\\2026\\ES6 Tutorial - Learn Modern JavaScript in 1 Hour [NCwa_xi0Uuc].webm",
      extname: "webm",
      size: 78801641,
      length: "00:50:04",
      deprecated: false,
      date: "June 2025",
      authors: ["Mosh Hamedani"],
      needApps: false,
      apps: [],
      needModules: false,
      modules: [],
      rating: "4",
      chapters: [
        {
          id: 1776127531096,
          title: "Introduction",
          time: "00:00:00",
          icon: "bi-bookmark",
        },
        {
          id: 1776880572343,
          title: "Topics",
          time: "00:00:14",
          icon: "bi-bookmark-heart",
        },
        {
          id: 1776562164186,
          title: "Var, Let, Const",
          time: "00:01:47",
          icon: "bi-bookmark",
        },
        {
          id: 1776562202306,
          title: "Objects",
          time: "00:05:41",
          icon: "bi-bookmark",
        },
        {
          id: 1776980231772,
          title: "The this Keyword",
          time: "00:08:28",
          icon: "bi-bookmark-star",
        },
        {
          id: 1776562281722,
          title: "Binding This",
          time: "00:11:20",
          icon: "bi-bookmark",
        },
        {
          id: 1777470397038,
          title: "Paused at last watched point.",
          time: "00:31:21",
          icon: "bi-pause-circle",
        },
      ],
      keywords: [
        "JavaScript",
        " let",
        " const",
        " objects",
        " this",
        " arrow",
        " functions",
        " destructuring",
        " spread",
        " classes",
        " modules",
      ],
      notes: "- vite 4.1.0 used in video... ",
    },
    {
      id: 1777567765513,
      file: "Github Tutorial _ In Depth Explanation on Git & Github (DevOps Tools) from Andrei Neagoie-6bjCvZEX52w.webm",
      path: "C:\\Videos\\apps\\Github Tutorial _ In Depth Explanation on Git & Github (DevOps Tools) from Andrei Neagoie-6bjCvZEX52w.webm",
      size: 124901589,
      length: "00:38:10",
      deprecated: false,
      date: "",
      description: "",
      authors: [""],
      needApps: false,
      apps: [],
      needModules: false,
      modules: [],
      rating: "0",
      notes: "",
      chapters: [
        {
          id: 1777567765513,
          title: "Introduction",
          time: "00:00:00",
          icon: "bi-bookmark",
        },
        {
          id: 1779750536650,
          title: "Paused at last watched point.",
          time: "00:17:26",
          icon: "bi-pause-circle",
        },
      ],
      keywords: [""],
      extname: "webm",
    },
    {
      id: 1776019938342,
      file: "Intro to Backend Web Development - Node.js & Express Tutorial for Beginners [KOutPbKc9UM].webm",
      description: "An intro tutorial on backend web development",
      path: "C:\\Videos\\2026\\Intro to Backend Web Development - Node.js & Express Tutorial for Beginners [KOutPbKc9UM].webm",
      extname: "webm",
      size: 274893757,
      length: "02:26:21",
      deprecated: false,
      date: "2025",
      authors: ["freeCodeCamp"],
      needApps: false,
      apps: [],
      needModules: true,
      modules: [
        {
          id: 1777062149056,
          name: "dotenv",
          videoVersion: "17.2.2",
          versionAvailable: false,
        },
        {
          id: 1777064077745,
          name: "express",
          videoVersion: "5.1.0",
          versionAvailable: false,
        },
      ],
      rating: "0",
      chapters: [
        {
          id: 1776127618916,
          title: "Introduction",
          time: "00:00:00",
          icon: "bi-bookmark",
        },
        {
          id: 1777059877424,
          title: "Overview",
          time: "00:01:27",
          icon: "bi-bookmark",
        },
        {
          id: 1777061241036,
          title: "Project setup",
          time: "00:09:26",
          icon: "bi-bookmark-plus",
        },
        {
          id: 1777057429515,
          title: "Connecting to a database MongoDB Atlas",
          time: "00:12:56",
          icon: "bi-bookmark-plus",
        },
        {
          id: 1777061830351,
          title: "Install express",
          time: "00:20:56",
          icon: "bi-bookmark-plus",
        },
        {
          id: 1777061918604,
          title: "Install Mongoose",
          time: "00:25:38",
          icon: "bi-bookmark-plus",
        },
        {
          id: 1777062041164,
          title: "Install dotenv",
          time: "00:32:04",
          icon: "bi-bookmark-plus",
        },
        {
          id: 1777062918517,
          title: "Install nodemon",
          time: "00:39:58",
          icon: "bi-bookmark-plus",
        },
        {
          id: 1777067368207,
          title: "Database Models",
          time: "00:46:19",
          icon: "bi-bookmark",
        },
        {
          id: 1777470416096,
          title: "Paused at last watched point.",
          time: "00:46:25",
          icon: "bi-pause-circle",
        },
        {
          id: 1777068277953,
          title: "Routes",
          time: "00:53:37",
          icon: "bi-bookmark",
        },
        {
          id: 1777068539304,
          title: "Controllers",
          time: "00:55:59",
          icon: "bi-bookmark",
        },
        {
          id: 1777078369469,
          title: "HTTP primer",
          time: "01:15:48",
          icon: "bi-bookmark",
        },
        {
          id: 1777470423525,
          title: "Paused at last watched point.",
          time: "01:16:30",
          icon: "bi-pause-circle",
        },
        {
          id: 1777128217032,
          title: "Postman",
          time: "01:20:32",
          icon: "bi-bookmark",
        },
        {
          id: 1777141744174,
          title: "Post is not working.  ",
          time: "01:25:09",
          icon: "bi-bookmark-x",
        },
      ],
      keywords: ["Node.js", " MongoDB", " JavaScript", " Express"],
      notes:
        "- The video uses MongoDB Atlas, but you can use your local MongoDB (localhost:27017)",
    },
    {
      id: 1776975571856,
      file: "Learn Git In 15 Minutes-USjZcfj8yxE.mp4",
      path: "C:\\Videos\\apps\\Learn Git In 15 Minutes-USjZcfj8yxE.mp4",
      size: 60581257,
      length: "00:15:58",
      deprecated: false,
      date: "",
      description: "",
      authors: [""],
      needApps: false,
      apps: [],
      needModules: false,
      modules: [],
      rating: "0",
      notes: "",
      chapters: [
        {
          id: 1776975571857,
          title: "Introduction",
          time: "00:00:00",
          icon: "bi-bookmark",
        },
      ],
      keywords: [""],
      extname: "mp4",
    },
    {
      id: 1776019938343,
      file: "Learn React JS - Full Beginners Tutorial & Practice Projects [x4rFhThSX04].webm",
      description: "",
      path: "C:\\Videos\\2026\\Learn React JS - Full Beginners Tutorial & Practice Projects [x4rFhThSX04].webm",
      extname: "webm",
      size: 1984960937,
      length: "15:40:53",
      deprecated: false,
      date: "",
      authors: [""],
      needApps: false,
      apps: [
        {
          id: 1780195238724,
          name: "vite",
          videoVersion: "",
          versionAvailable: false,
        },
      ],
      needModules: false,
      modules: [],
      rating: "4.5",
      chapters: [
        {
          id: 1776127641699,
          title: "Introduction",
          time: "00:00:00",
          icon: "bi-bookmark",
        },
        {
          id: 1780189895112,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "The Course",
          time: "00:01:16",
        },
        {
          id: 1780190012728,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "1-1: Static Pages",
          time: "00:06:08",
        },
        {
          id: 1780190087790,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "1-2: First react Code",
          time: "00:08:39",
        },
        {
          id: 1780190211189,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "1-3: First React Challenge",
          time: "00:15:19",
        },
        {
          id: 1780190378086,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "1-4: Local Setup w/ Vite",
          time: "00:18:20",
        },
        {
          id: 1780190487445,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "1-5: Libraries/Frameworks",
          time: "00:24:25",
        },
        {
          id: 1780190585452,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "1-6: React.createElement()",
          time: "00:33:21",
        },
        {
          id: 1780190619573,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "1-7: JSX",
          time: "00:36:12",
        },
        {
          id: 1780190712556,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "1-8: Why React? It's Composable!",
          time: "00:38:28",
        },
        {
          id: 1780190777934,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "1-9: Why  React? It's Declarative!",
          time: "00:45:55",
        },
        {
          id: 1780190843152,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "1-10: Random housekeeping",
          time: "00:51:30",
        },
        {
          id: 1780190909643,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "1-11: ReactFacts Project - Markup",
          time: "01:00:15",
        },
        {
          id: 1780190949595,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "1-12: Pop quiz",
          time: "01:04:03",
        },
        {
          id: 1780190986439,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "1-13: Custom Components",
          time: "01:10:16",
        },
        {
          id: 1780191040244,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "1-14: Custom Components Challenge Part 2",
          time: "01:17:01",
        },
        {
          id: 1780191164445,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "1-15: Custom Components Quiz",
          time: "01:20:40",
        },
        {
          id: 1780191224434,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "1-16: Fragments",
          time: "01:23:27",
        },
        {
          id: 1780191273155,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "1-17: Custom Components Parent/Child Components",
          time: "01:25:59",
        },
        {
          id: 1780191312445,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "1-18: Styling with Classes",
          time: "01:31:25",
        },
        {
          id: 1780191388667,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "1-19: Organizing Components",
          time: "01:40:04",
        },
        {
          id: 1780191428811,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "1-20: Make Mental Outline of Project",
          time: "01:45:30",
        },
        {
          id: 1777081336730,
          title: "html something",
          time: "01:48:41",
          icon: "bi-bookmark",
        },
        {
          id: 1780191483763,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "1-21: Initial Project Setup",
          time: "01:49:24",
        },
        {
          id: 1780191770033,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "1-22: ReactFacts Project: Navbar & Styling",
          time: "01:54:03",
        },
        {
          id: 1780191759276,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "1-23: ReactFacts Project: Main Content Section",
          time: "02:02:09",
        },
        {
          id: 1780191750633,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "1-24: ReactFacts Project: Coloring the Bullets",
          time: "02:08:48",
        },
        {
          id: 1780191737202,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "1-25: ReactFacts Project:  Add Background Image",
          time: "02:10:58",
        },
        {
          id: 1780191843706,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "1-26: Section 1 Recap",
          time: "02:15:46",
        },
        {
          id: 1777244693091,
          title: "Section2-Lesson1: Section 2 Intro",
          time: "02:18:00",
          icon: "bi-bookmark",
        },
        {
          id: 1780191874834,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "2-1: Section 2 Intro",
          time: "02:18:00",
        },
        {
          id: 1780191914131,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "2-2: Travel Journal - Header",
          time: "02:20:28",
        },
        {
          id: 1780191991850,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "2-3: Travel Journal Entry Component",
          time: "02:28:05",
        },
        {
          id: 1780192049403,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "2-4: Problem - Not reusable",
          time: "02:38:14",
        },
        {
          id: 1780192108688,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "2-5: Props Part 1: Understanding the Concept",
          time: "02:40:32",
        },
        {
          id: 1780192163682,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "2-6: Props Part 2: Reusable Components",
          time: "02:43:52",
        },
        {
          id: 1780192191802,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "2-7: Aside JS inside JSX",
          time: "02:45:47",
        },
        {
          id: 1780192302200,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "2-8: Props Part 3: Create a Contact Component",
          time: "02:53:33",
        },
        {
          id: 1780192377152,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "2-9: Props Part 4: Passing Data Into a Component",
          time: "02:57:20",
        },
        {
          id: 1780192443275,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "2-10: Props Part 5: Receiving props in a component",
          time: "03:04:57",
        },
        {
          id: 1780192558546,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "2-11: Prop quiz! (Get it??)",
          time: "03:12:29",
        },
        {
          id: 1780192613024,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "2-12: Destructuring props",
          time: "03:16:57",
        },
        {
          id: 1780192683320,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "2-12: Destructuring props",
          time: "03:16:58",
        },
        {
          id: 1780192730264,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "2-13: Props practice",
          time: "03:22:10",
        },
        {
          id: 1780192843359,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "2-14: Non-string props",
          time: "03:31:11",
        },
        {
          id: 1780192894631,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "2-15: Importing static assets",
          time: "03:37:25",
        },
        {
          id: 1780192931911,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "2-16: Pass props to Entry component",
          time: "03:40:26",
        },
        {
          id: 1780192995896,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "2-17: Review - array .map()",
          time: "03:46:54",
        },
        {
          id: 1780193166271,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "2-18: React can render arrays",
          time: "03:54:24",
        },
        {
          id: 1777470445527,
          title: "Paused at last watched point.",
          time: "03:58:58",
          icon: "bi-pause-circle",
        },
        {
          id: 1780193214487,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "2-19: Mapping components",
          time: "03:59:35",
        },
        {
          id: 1780193244752,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "2-20: Map quiz!",
          time: "04:05:46",
        },
        {
          id: 1780193305294,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "2-21: Travel Journal: Map Entry Components",
          time: "04:09:52",
        },
        {
          id: 1780193343799,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "2-22: Travel Journal: key prop",
          time: "04:16:36",
        },
        {
          id: 1780193408823,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "2-23: Travel Journal: Pass objects as props",
          time: "04:20:52",
        },
        {
          id: 1780193476726,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "2-24: Travel Journal: Spread object as props",
          time: "04:26:34",
        },
        {
          id: 1780193507813,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "2-25: Section 2 Recap",
          time: "04:30:52",
        },
        {
          id: 1780239287221,
          icon: "bi-bookmark-x",
          iconColor: "text-primary",
          title: "3-1: Section 3 Intro",
          time: "04:33:02",
          notes:
            "This tutorial uses Claude... viewing the instruction is still helpful though. ",
        },
        {
          id: 1780239192911,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "3-2: Chef Claude: Header",
          time: "04:37:42",
        },
        {
          id: 1780239304705,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "3-52: API Sign Ups (AI)",
          time: "09:17:38",
        },
        {
          id: 1780239323506,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "4-1: Section 4 Intro",
          time: "09:51:21",
        },
        {
          id: 1780269875510,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "4-2:Meme Generator Starting Point",
          time: "09:54:02",
        },
        {
          id: 1780269996245,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "4-3: Meme Generator State",
          time: "09:56:30",
        },
        {
          id: 1780270152481,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "4-4: Meme Generator Controlled Components - part 1",
          time: "09:59:17",
        },
        {
          id: 1780270145360,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "4-5: Meme Generator Controlled Components - part 2",
          time: "10:05:16",
        },
        {
          id: 1780270200453,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "4-6: Meme Generator Planning data fetch",
          time: "10:11:00",
        },
        {
          id: 1780270331015,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "4-7: Functional programming in React",
          time: "10:13:09",
        },
        {
          id: 1780270423671,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "4-8: Fetching data in React",
          time: "10:18:04",
        },
        {
          id: 1780270468261,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "4-9: Intro to useEffect",
          time: "10:24:08",
        },
        {
          id: 1780270515191,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "4-10: useEffect() syntax and default behavior",
          time: "10:26:54",
        },
        {
          id: 1780270555261,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "4-11: useEffect() Dependencies array",
          time: "10:30:46",
        },
        {
          id: 1780270672685,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "4-12: useEffect empty dependencies array",
          time: "10:38:20",
        },
        {
          id: 1780270800496,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "4-13: useEffect quiz!",
          time: "10:40:59",
        },
        {
          id: 1780270775085,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "4-14: useEffect practice!",
          time: "10:46:01",
        },
        {
          id: 1780270845389,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "4-15: Meme Generator Fetch Memes",
          time: "10:50:45",
        },
        {
          id: 1780276717916,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "4-16: State and Effect practices",
          time: "10:58:24",
        },
        {
          id: 1780276816035,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "4-17: useEffect cleanup function",
          time: "11:06:44",
        },
        {
          id: 1780276879627,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "4-18: Meme Generator Get random meme",
          time: "11:15:04",
        },
        {
          id: 1780276916687,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "4-19: Sneak peak: refs",
          time: "11:19:46",
        },
        {
          id: 1780277005655,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "4-20: useEffect practice: scrollIntoView()",
          time: "11:29:49",
        },
        {
          id: 1780277075038,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "4-21: scrollIntoView() iFrame bug fix",
          time: "11:36:02",
        },
        {
          id: 1780277115812,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "4-22: Section 4 Outro",
          time: "11:39:28",
        },
        {
          id: 1780239340690,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "5-1: Tenzies Intro",
          time: "11:41:14",
        },
        {
          id: 1780239545726,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "5-2: Tenzies: Setup",
          time: "11:43:32",
        },
        {
          id: 1780239799248,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "5-3: Tenzies: Die component",
          time: "11:51:47",
        },
        {
          id: 1780277269902,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "5-4: Tenzies: Generate 10 random numbers",
          time: "11:59:28",
        },
        {
          id: 1780277352167,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "5-5: Tenzies: Map array to Die components",
          time: "12:05:10",
        },
        {
          id: 1780277402116,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "5-6: Tenzies: Roll dice button",
          time: "12:08:16",
        },
        {
          id: 1780277434089,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "5-7: Tenzies: Change dice to objects",
          time: "12:13:15",
        },
        {
          id: 1780277475610,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "5-8: Tenzies: Styling held dice",
          time: "12:17:52",
        },
        {
          id: 1780277648449,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "5-9: Tenzies: Hold dice - part 1",
          time: "12:21:15",
        },
        {
          id: 1780277701347,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "5-10: Tenzies: Hold dice - part 2",
          time: "12:28:00",
        },
        {
          id: 1780277762313,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "5-11: Tenzies: Hold dice - part 3",
          time: "12:32:42",
        },
        {
          id: 1780277828874,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "5-12: Tenzies: End game - part 1",
          time: "12:36:42",
        },
        {
          id: 1780277876749,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "5-13: Tenzies: End game - part 2",
          time: "12:43:02",
        },
        {
          id: 1780277945031,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "5-14: Tenzies: End game - part 3",
          time: "12:48:56",
        },
        {
          id: 1780277998563,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "5-15: Tenzies: Lazy State Initialization",
          time: "12:51:47",
        },
        {
          id: 1780278163823,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "5-16: Tenzies: New game",
          time: "12:55:10",
        },
        {
          id: 1780278140773,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "5-17: Tenzies: Accessibility Improvements",
          time: "12:58:18",
        },
        {
          id: 1780278271681,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "5-18: Tenzies: Accessibility Improvements - part 2",
          time: "13:02:26",
        },
        {
          id: 1780278257727,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "5-19: Tenzies Outro",
          time: "13:09:55",
        },
        {
          id: 1780278370945,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "6-1: Assembly Endgame Intro",
          time: "13:11:15",
        },
        {
          id: 1780278448734,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "6-2: Assembly Endgame Project Planning",
          time: "13:13:20",
        },
        {
          id: 1780278491997,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "6-3: Assembly Endgame Header Section",
          time: "13:18:41",
        },
        {
          id: 1780278555111,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "5-4: Assembly Endgame Status Section",
          time: "13:22:30",
        },
        {
          id: 1780278610683,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "6-5: Assembly Endgame Languages List",
          time: "13:26:10",
        },
        {
          id: 1780278657275,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "6-6: Assembly Endgame Word Display",
          time: "13:31:53",
        },
        {
          id: 1780278707487,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "6-7: Assembly Endgame Keyboard",
          time: "13:37:26",
        },
        {
          id: 1780278743504,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "6-8: Assembly Endgame  Save the guessed letters",
          time: "13:41:36",
        },
        {
          id: 1780278810404,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "6-9: Assembly Endgame Keyboard letter styles for guesses",
          time: "13:48:52",
        },
        {
          id: 1780279212977,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title:
            "6-10: Assembly Endgame Only display correctly guessed letters in word",
          time: "13:58:17",
        },
        {
          id: 1780279248179,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "6-11: Assembly Endgame Wrong guess count",
          time: "14:01:05",
        },
        {
          id: 1780279591587,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "6-12: Assembly Endgame Lost languages",
          time: "14:06:12",
        },
        {
          id: 1780279346474,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "6-13: Assembly Endgame isGameOver",
          time: "14:11:19",
        },
        {
          id: 1780279395929,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "5-14: Assembly Endgame Display won/lost status",
          time: "14:17:26",
        },
        {
          id: 1780279453955,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "6-15: Assembly Endgame Quick CSS alignment fix",
          time: "14:25:32",
        },
        {
          id: 1780279583952,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title:
            "6-16: Assembly Endgame Conditional rendering with a helper function",
          time: "14:28:11",
        },
        {
          id: 1780279659522,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "6-17: Assembly Endgame Backlog inventory",
          time: "14:31:11",
        },
        {
          id: 1780279694467,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "6-18: Assembly Endgame Farewell messages",
          time: "14:33:19",
        },
        {
          id: 1780279807070,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title:
            "6-19: Assembly Endgame Disable keyboard when the game is over",
          time: "14:44:03",
        },
        {
          id: 1780279899313,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title:
            "6-12: Assembly Endgame Make the game more a11y-friendly part 1",
          time: "14:45:39",
        },
        {
          id: 1780280029866,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title:
            "6-21: Assembly Endgame Make the game more a11y-friendly part 2",
          time: "14:53:25",
        },
        {
          id: 1780280112568,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "6-22: Assembly Endgame Choose random word",
          time: "14:57:20",
        },
        {
          id: 1780280194338,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "6-23: Assembly Endgame New game button resets the game",
          time: "15:00:53",
        },
        {
          id: 1780280245989,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "6-24: Assembly Endgame Display missed letters when lost",
          time: "15:03:08",
        },
        {
          id: 1780280328525,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "6-25: Assembly Endgame",
          time: "15:06:49",
        },
        {
          id: 1780280365488,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "6-26: Assembly Endgame Outro",
          time: "15:09:28",
        },
        {
          id: 1780280416891,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "6-27: Course Outro",
          time: "15:10:53",
        },
        {
          id: 1780280695450,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "Helpful React VS Code Extensions",
          time: "15:18:12",
        },
        {
          id: 1780280753002,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "Moving to VS Code",
          time: "15:19:51",
        },
        {
          id: 1780280798588,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "ES7 + React Snippets Extension",
          time: "15:23:03",
        },
        {
          id: 1780280842707,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "Import Extension",
          time: "15:27:24",
        },
        {
          id: 1780280918826,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "React Developer Tools Chrome Extension",
          time: "15:34:42",
        },
        {
          id: 1780280959674,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "React Component Tree",
          time: "15:38:09",
        },
        {
          id: 1780281144811,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "ReacTree",
          time: "15:39:09",
          notes: "We should get this!",
        },
      ],
      keywords: ["MongoDB", " Vite", " Mac"],
      notes: "",
    },
    {
      id: 1776975571858,
      file: "Learn Visual Studio Code in 7min (Official Beginner Tutorial)-B-s71n0dHUk.mp4",
      path: "C:\\Videos\\apps\\Learn Visual Studio Code in 7min (Official Beginner Tutorial)-B-s71n0dHUk.mp4",
      size: 25890287,
      length: "00:00:00",
      deprecated: false,
      date: "",
      description: "",
      authors: [],
      needApps: false,
      apps: [],
      needModules: true,
      modules: [],
      rating: 0,
      notes: "",
      chapters: [
        {
          id: 1776975571859,
          title: "Introduction",
          time: "00:00:00",
          icon: "bi-bookmark",
        },
      ],
      keywords: [],
      extname: "mp4",
    },
    {
      id: 1776019938345,
      file: "MERN Stack Tutorial for Beginners with Deployment - 2025 [F9gB5b4jgOI].webm",
      description: "",
      path: "C:\\Videos\\2026\\MERN Stack Tutorial for Beginners with Deployment - 2025 [F9gB5b4jgOI].webm",
      extname: "webm",
      size: 568454172,
      length: "03:34:54",
      deprecated: false,
      date: "2025",
      authors: ["freecodecamp.org"],
      needApps: true,
      apps: [
        {
          id: 1776620600389,
          name: "Postman for Windows",
          videoVersion: "7.36.0",
          versionAvailable: true,
        },
      ],
      needModules: true,
      modules: [
        {
          id: 1779159524939,
          name: "cors",
          videoVersion: "2.8.5",
          versionAvailable: true,
        },
        {
          id: 1777660719647,
          name: "daisyui",
          videoVersion: "4.12.24",
          versionAvailable: false,
        },
        {
          id: 1776564759639,
          name: "dotenv",
          videoVersion: "16.5.0",
          versionAvailable: false,
        },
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
        {
          id: 1777325711866,
          name: "react-router",
          videoVersion: "7.9.5",
          versionAvailable: true,
        },
        {
          id: 1777660037258,
          name: "tailwindcss",
          videoVersion: "3.4.15",
          versionAvailable: true,
        },
      ],
      rating: "3.5",
      chapters: [
        {
          id: 1776127702303,
          title: "Introduction",
          time: "00:00:00",
          icon: "bi-bookmark",
        },
        {
          id: 1776127714909,
          title: "Tutorial Overview",
          time: "00:00:24",
          icon: "bi-bookmark",
        },
        {
          id: 1776200440079,
          title: "Node.js info and install",
          time: "00:01:56",
          icon: "bi-bookmark",
        },
        {
          id: 1776200720596,
          title: "Directory setup",
          time: "00:02:22",
          icon: "bi-bookmark",
        },
        {
          id: 1776200699402,
          title: "MERN Stack Overview",
          time: "00:02:58",
          icon: "bi-bookmark",
        },
        {
          id: 1776200925638,
          title: "Backend",
          time: "00:06:10",
          icon: "bi-bookmark",
        },
        {
          id: 1776201228586,
          title: "npm init",
          time: "00:06:28",
          icon: "bi-bookmark",
        },
        {
          id: 1776201289229,
          title: "npm i express",
          time: "00:06:43",
          icon: "bi-bookmark",
        },
        {
          id: 1776201762710,
          title: '"type": "module"',
          time: "00:09:27",
          icon: "bi-bookmark",
        },
        {
          id: 1776201917587,
          title: "package.json scripts",
          time: "00:10:27",
          icon: "bi-bookmark",
        },
        {
          id: 1776202006453,
          title: "First route",
          time: "00:11:39",
          icon: "bi-bookmark",
        },
        {
          id: 1776202344204,
          title: "API explanation",
          time: "00:13:08",
          icon: "bi-bookmark",
        },
        {
          id: 1776203424632,
          title: "Status Codes",
          time: "00:19:45",
          icon: "bi-bookmark",
        },
        {
          id: 1776203787639,
          title: "nodemon",
          time: "00:26:04",
          icon: "bi-bookmark",
        },
        {
          id: 1776203775509,
          title: "npm start",
          time: "00:28:07",
          icon: "bi-bookmark",
        },
        {
          id: 1776203865895,
          title: "More routes",
          time: "00:29:37",
          icon: "bi-bookmark",
        },
        {
          id: 1776344314298,
          title: "controllers folder",
          time: "00:39:19",
          icon: "bi-bookmark",
        },
        {
          id: 1776344249690,
          title: "src folder",
          time: "00:43:12",
          icon: "bi-bookmark",
        },
        {
          id: 1776344874376,
          title: "MongoDb ",
          time: "00:44:16",
          icon: "bi-bookmark",
        },
        {
          id: 1776538161164,
          title: "Install mongoose@7.0.3",
          time: "00:49:56",
          icon: "bi-bookmark",
        },
        {
          id: 1776544524365,
          title: "npm i dotenv",
          time: "00:55:14",
          icon: "bi-bookmark",
        },
        {
          id: 1776564919395,
          title: "Create a model",
          time: "00:59:39",
          icon: "bi-bookmark",
        },
        {
          id: 1776621481049,
          title: "getAllNotes controller",
          time: "01:04:25",
          icon: "bi-bookmark",
        },
        {
          id: 1776621570943,
          title: "createNote controller",
          time: "01:07:48",
          icon: "bi-bookmark",
        },
        {
          id: 1776621657274,
          title: "Put controller temp",
          time: "01:13:09",
          icon: "bi-bookmark",
        },
        {
          id: 1776621690962,
          title: "UpdateNote",
          time: "01:13:09",
          icon: "bi-bookmark",
        },
        {
          id: 1779898132808,
          icon: "bi-bookmark-x",
          iconColor: "text-primary",
          title: "Paused here",
          time: "01:17:12",
        },
        {
          id: 1776634525368,
          title: "deleteNote controller",
          time: "01:19:04",
          icon: "bi-bookmark",
        },
        {
          id: 1776636390253,
          title: "getNoteById controller",
          time: "01:20:48",
          icon: "bi-bookmark",
        },
        {
          id: 1776637916849,
          title: "middleware",
          time: "01:26:33",
          icon: "bi-bookmark",
        },
        {
          id: 1779225411548,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "Frontend development",
          time: "01:46:16",
        },
        {
          id: 1777044153916,
          title: "rafce",
          time: "01:48:47",
          icon: "bi-bookmark-heart",
        },
        {
          id: 1777663627017,
          icon: "bi-bookmark-plus",
          iconColor: "text-info",
          title: "react-hot-toast",
          time: "01:51:43",
        },
        {
          id: 1777656028541,
          icon: "bi-bookmark-plus",
          iconColor: "text-info",
          title: "TailwindCss install",
          time: "01:54:29",
          notes:
            'To install tailwindcss: \nadd tho package.json "overrides": { "minimatch": "10.0.1" }\nnpm i tallwindcss@3.4.3',
        },
        {
          id: 1777659340660,
          icon: "bi-bookmark-plus",
          iconColor: "text-info",
          title: "Tailwind CSS IntelliSense",
          time: "01:55:58",
        },
        {
          id: 1777659986610,
          icon: "bi-bookmark-plus",
          iconColor: "text-info",
          title: "DaisyUI",
          time: "01:56:23",
          notes: "daisyui 4.12.24",
        },
        {
          id: 1779159186035,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "Navbar.jsx",
          time: "02:03:25",
        },
        {
          id: 1779159269053,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "RateLimited.x",
          time: "02:08:46",
        },
        {
          id: 1779159455834,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "CORS",
          time: "02:13:26",
        },
        {
          id: 1779160247010,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "Display the  notes",
          time: "02:21:34",
        },
        {
          id: 1779205511388,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "NoteCard.jsx",
          time: "02:24:11",
        },
        {
          id: 1779331493597,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "Utils.js",
          time: "02:28:25",
        },
        {
          id: 1779331395612,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "Create Page",
          time: "02:31:47",
        },
        {
          id: 1779380968169,
          icon: "bi-bookmark-x",
          iconColor: "text-primary",
          title: "RateLimit issue...",
          time: "02:45:03",
          notes:
            "Skip lines 32 -36. RateLimiting is not available to students (timestamp form 2.43.46 to 2:45:48) ",
        },
        {
          id: 1779381157820,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "axios.js",
          time: "02:45:51",
        },
        {
          id: 1779381871801,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "Delete functionality",
          time: "02:49:38",
        },
        {
          id: 1779500541217,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "NotesNotFound",
          time: "02:55:20",
        },
        {
          id: 1779503077705,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "Detail page",
          time: "02:57:25",
        },
        {
          id: 1779650061757,
          icon: "bi-bookmark-x",
          iconColor: "text-primary",
          title: "Deployment",
          time: "03:11:51",
          notes: "Uses an internet resource",
        },
        {
          id: 1779650065056,
          title: "Paused at last watched point.",
          time: "03:12:28",
          icon: "bi-pause-circle",
        },
      ],
      keywords: ["MongoDB ", "Express", " React", " node", " JavaScript"],
      notes:
        '- He uses MongoDB Atlas, but just use "mongodb://localhost:27017/notes_db" as your connection string.\n- mongoose: He first asks for v.7.0.3, then installs 8.14.3, and we have 8.19.2 (using npm i mongoose@latest\n- dotenv: he wants 16.5.0,  we have 16.4.5\n-Postman version we have seemed to work for the most part.',
    },
    {
      id: 1776019938344,
      file: "Material UI (MUI) Complete Course - Master Reacts Most Popular UI Library [XQVcsGbMBCM].webm",
      description: "",
      path: "C:\\Videos\\2026\\Material UI (MUI) Complete Course - Master Reacts Most Popular UI Library [XQVcsGbMBCM].webm",
      extname: "webm",
      size: 595758053,
      length: "01:26:01",
      deprecated: false,
      date: "",
      authors: [""],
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
          icon: "bi-bookmark",
        },
        {
          id: 1776478409774,
          title: "Installation",
          time: "00:00:38",
          icon: "bi-bookmark",
        },
      ],
      keywords: ["MUI", " Material UI"],
      notes: "",
    },
    {
      id: 1776019938346,
      file: "Node JS Full Course 2024 - Complete Backend Development Course - Part 1 [MIJt9H69QVc].webm",
      description: "",
      path: "C:\\Videos\\2026\\Node JS Full Course 2024 - Complete Backend Development Course - Part 1 [MIJt9H69QVc].webm",
      extname: "webm",
      size: 1455758017,
      length: "11:06:04",
      deprecated: false,
      date: "",
      authors: [""],
      needApps: false,
      apps: [],
      needModules: false,
      modules: [],
      rating: "3.5",
      chapters: [
        {
          id: 1776127758007,
          title: "Introduction",
          time: "00:00:00",
          icon: "bi-bookmark",
        },
        {
          id: 1777142250423,
          title: "Express",
          time: "01:39:41",
          icon: "bi-bookmark",
        },
        {
          id: 1777163716275,
          title: "Mongoose",
          time: "02:59:11",
          icon: "bi-bookmark",
        },
        {
          id: 1777169666856,
          title: "findOne",
          time: "03:23:12",
          icon: "bi-bookmark",
        },
        {
          id: 1777169765001,
          title: "findByIdAndUpdate",
          time: "03:36:56",
          icon: "bi-bookmark",
        },
        {
          id: 1777169857450,
          title: "Book Project",
          time: "03:40:25",
          icon: "bi-bookmark-heart",
        },
        {
          id: 1777236631921,
          title: "dotenv.config()",
          time: "03:46:56",
          icon: "bi-bookmark-x",
        },
        {
          id: 1777228751803,
          title: "Book model",
          time: "03:53:27",
          icon: "bi-bookmark",
        },
        {
          id: 1777228738373,
          title: "Book route & controller",
          time: "03:57:45",
          icon: "bi-bookmark",
        },
        {
          id: 1777231549469,
          title: "Complete book controllers",
          time: "04:05:40",
          icon: "bi-bookmark",
        },
        {
          id: 1777294225517,
          title: "addNewBook controller ",
          time: "04:06:53",
          icon: "bi-bookmark",
        },
        {
          id: 1777294697991,
          title: "Setup getAllBooks controller",
          time: "04:12:49",
          icon: "bi-bookmark",
        },
        {
          id: 1777294473293,
          title: "Setup getSingleBookkById controller",
          time: "04:17:11",
          icon: "bi-bookmark",
        },
        {
          id: 1777294563271,
          title: "Setup deleteBook Controller",
          time: "04:21:32",
          icon: "bi-bookmark",
        },
        {
          id: 1777294664813,
          title: "Setup updateController",
          time: "04:25:25",
          icon: "bi-bookmark",
        },
        {
          id: 1777258587967,
          title: "One more thing",
          time: "04:29:49",
          icon: "bi-bookmark-check",
        },
        {
          id: 1777470534209,
          title: "Paused at last watched point.",
          time: "04:29:50",
          icon: "bi-pause-circle",
        },
        {
          id: 1777294964718,
          title: "Authentication Intro",
          time: "04:32:37",
          icon: "bi-bookmark",
        },
        {
          id: 1777295661925,
          title: "Setup UserSchema",
          time: "04:49:57",
          icon: "bi-bookmark",
        },
      ],
      keywords: ["MongoDB", " Express", " Node.js"],
      notes: "",
    },
    {
      id: 1776019938347,
      file: "Node JS Tutorial For Beginners 2025 - Node JS Backend Tutorials Step by Step With Example [yGl3f0xTl_0].webm",
      description: "",
      path: "C:\\Videos\\2026\\Node JS Tutorial For Beginners 2025 - Node JS Backend Tutorials Step by Step With Example [yGl3f0xTl_0].webm",
      extname: "webm",
      size: 452100957,
      length: "02:34:50",
      deprecated: false,
      date: "",
      authors: [""],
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
          icon: "bi-bookmark",
        },
      ],
      keywords: ["Node.js", " JavaScript", " Express"],
      notes: "",
    },
    {
      id: 1776019938348,
      file: "Node.js Crash Course [32M1al-Y6Ag].webm",
      description: "",
      path: "C:\\Videos\\2026\\Node.js Crash Course [32M1al-Y6Ag].webm",
      extname: "webm",
      size: 174807865,
      length: "01:30:07",
      deprecated: false,
      date: "2024",
      authors: ["@traversymedia"],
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
      needModules: false,
      modules: [],
      rating: "0",
      chapters: [
        {
          id: 1776127783370,
          title: "Introduction",
          time: "00:00:00",
          icon: "bi-bookmark",
        },
        {
          id: 1778880335120,
          title: "Paused at last watched point.",
          time: "00:00:56",
          icon: "bi-pause-circle",
        },
      ],
      keywords: ["node.js ", "javascript"],
      notes: "",
    },
    {
      id: 1776019938349,
      file: "Node.js Crash Course [fBNz5xF-Kx4].webm",
      description: "",
      path: "C:\\Videos\\2026\\Node.js Crash Course [fBNz5xF-Kx4].webm",
      extname: "webm",
      size: 272164393,
      length: "02:06:34",
      deprecated: false,
      date: "unknown",
      authors: ["@traversymedia"],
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
      rating: "4",
      chapters: [
        {
          id: 1776127795940,
          title: "Introduction",
          time: "00:00:00",
          icon: "bi-bookmark",
        },
        {
          id: 1777227417687,
          title: "Modules",
          time: "00:19:36",
          icon: "bi-bookmark",
        },
        {
          id: 1777227843868,
          title: "export",
          time: "00:26:18",
          icon: "bi-bookmark-star",
        },
        {
          id: 1777307553574,
          title: "fs",
          time: "01:25:51",
          icon: "bi-bookmark",
        },
      ],
      keywords: ["Node.js", " JavaScript", " modules"],
      notes: "",
    },
    {
      id: 1776975571860,
      file: "Personalize VS Code with Themes-HOShAQzOy4Q.mp4",
      path: "C:\\Videos\\apps\\Personalize VS Code with Themes-HOShAQzOy4Q.mp4",
      size: 6632248,
      length: "00:00:00",
      deprecated: false,
      date: "",
      description: "",
      authors: [],
      needApps: false,
      apps: [],
      needModules: true,
      modules: [],
      rating: 0,
      notes: "",
      chapters: [
        {
          id: 1776975571861,
          title: "Introduction",
          time: "00:00:00",
          icon: "bi-bookmark",
        },
      ],
      keywords: [],
      extname: "mp4",
    },
    {
      id: 1776019938351,
      file: "React Tutorial Full Course - Beginner to Pro (React 19, 2025) [TtPXvEcE11E].webm",
      description: "",
      path: "C:\\Videos\\2026\\React Tutorial Full Course - Beginner to Pro (React 19, 2025) [TtPXvEcE11E].webm",
      extname: "webm",
      size: 7067050494,
      length: "11:32:03",
      deprecated: false,
      date: "",
      authors: [""],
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
          icon: "bi-bookmark",
        },
        {
          id: 1777422239537,
          title: "HTML to React",
          time: "05:14:46",
          icon: "bi-bookmark-star",
        },
        {
          id: 1777431020419,
          title: "converting css to react",
          time: "05:23:01",
          icon: "bi-bookmark",
        },
        {
          id: 1777470580943,
          title: "Paused at last watched point.",
          time: "05:25:54",
          icon: "bi-pause-circle",
        },
      ],
      keywords: ["React", " JavaScript", " Node.js"],
      notes: "",
    },
    {
      id: 1776019938350,
      file: "React Tutorial for Beginners [SqcY0GlETPk].webm",
      description: "Essential JavaScript for React",
      path: "C:\\Videos\\2026\\React Tutorial for Beginners [SqcY0GlETPk].webm",
      extname: "webm",
      size: 184210986,
      length: "01:20:03",
      deprecated: false,
      date: "",
      authors: ["Mosh Hamedani"],
      needApps: true,
      apps: [
        {
          id: 1779043348052,
          name: "vite",
          videoVersion: "4.1.0",
          versionAvailable: true,
        },
      ],
      needModules: true,
      modules: [
        {
          id: 1780099430055,
          name: "react",
          videoVersion: "18.2.0",
          versionAvailable: true,
        },
        {
          id: 1780099447087,
          name: "react-dom",
          videoVersion: "18.2.0",
          versionAvailable: true,
        },
        {
          id: 1780099285671,
          name: "typescript",
          videoVersion: "4.9.3",
          versionAvailable: false,
        },
      ],
      rating: "4.5",
      chapters: [
        {
          id: 1776127809761,
          title: "Introduction",
          time: "00:00:00",
          icon: "bi-bookmark",
        },
        {
          id: 1776689897261,
          title: "Prerequisites",
          time: "00:01:57",
          icon: "bi-bookmark",
        },
        {
          id: 1776690459657,
          title: "What is React",
          time: "00:02:46",
          icon: "bi-bookmark",
        },
        {
          id: 1776693267686,
          title: "Setting Up the Development Envirronment",
          time: "00:04:59",
          icon: "bi-bookmark",
        },
        {
          id: 1776693820927,
          title: "Creating a React App",
          time: "00:06:26",
          icon: "bi-bookmark",
        },
        {
          id: 1776815961283,
          title: "Creating a React Component",
          time: "00:11:22",
          icon: "bi-bookmark",
        },
        {
          id: 1776826066261,
          title: "How React Works",
          time: "00:16:43",
          icon: "bi-bookmark",
        },
        {
          id: 1777470592384,
          title: "Paused at last watched point.",
          time: "00:17:51",
          icon: "bi-pause-circle",
        },
        {
          id: 1779041982815,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "React Ecosystem",
          time: "00:19:02",
        },
        {
          id: 1779043008364,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "Full react course pitch",
          time: "00:20:24",
        },
        {
          id: 1779041506119,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "Creating a ListGroup Component",
          time: "00:21:41",
        },
        {
          id: 1777052378247,
          title: "npm i bootstrap",
          time: "00:22:14",
          icon: "bi-bookmark",
        },
        {
          id: 1779055275599,
          title: "Paused at last watched point.",
          time: "00:23:57",
          icon: "bi-pause-circle",
        },
        {
          id: 1779121029220,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "Fragmments",
          time: "00:27:18",
        },
        {
          id: 1779121106129,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "Rendering Lists",
          time: "00:29:43",
        },
        {
          id: 1780078891716,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "Conditional Rendering",
          time: "00:33:13",
        },
        {
          id: 1779121313346,
          title: "Paused at last watched point.",
          time: "00:36:51",
          icon: "bi-pause-circle",
        },
        {
          id: 1780078990780,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "Handling Events",
          time: "00:38:36",
        },
        {
          id: 1780079385561,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "Managing State",
          time: "00:44:43",
        },
        {
          id: 1780079253123,
          title: "Paused at last watched point.",
          time: "00:49:19",
          icon: "bi-pause-circle",
        },
        {
          id: 1780079293064,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "Passing Data via Props",
          time: "00:50:45",
        },
        {
          id: 1780079500097,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "Passing Functions via Props",
          time: "00:54:42",
        },
        {
          id: 1780079551059,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "State vs Props",
          time: "00:58:28",
        },
        {
          id: 1777052596081,
          title: "Passing Children",
          time: "01:00:02",
          icon: "bi-bookmark-star",
        },
        {
          id: 1780079657731,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "Inspecting Components with React Dev Tools",
          time: "01:05:06",
        },
        {
          id: 1780087814015,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "Exercise: Building a Button Component",
          time: "01:07:16",
          notes:
            "To see Bootstrap buttons: \n- Open Zeal app\n- Select Bootstrap 5\n- Select Guides\n- Select Buttons",
        },
        {
          id: 1780105485014,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "Solution: Building a Button Component",
          time: "01:08:13",
        },
        {
          id: 1780087803315,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "Exercise: Showing an Alert",
          time: "01:14:17",
          notes:
            "To see Bootstrap buttons: \n- Open Zeal app\n- Select Bootstrap 5\n- Select Guides\n- Select Alerts",
        },
        {
          id: 1780105472277,
          icon: "bi-bookmark",
          iconColor: "text-secondary",
          title: "Solution: Showing an Alert",
          time: "01:15:05",
        },
      ],
      keywords: ["JavaScript", " React", " HTML", " bootstrap"],
      notes:
        "- vite 4.1.0 used in video\n- We have typescript 4.9.5 in verdaccio storage",
    },
    {
      id: 1776019938352,
      file: "Tailwind CSS v4 Full Course 2025 - Master Tailwind in One Hour [6biMWgD6_JY].webm",
      description: "",
      path: "C:\\Videos\\2026\\Tailwind CSS v4 Full Course 2025 - Master Tailwind in One Hour [6biMWgD6_JY].webm",
      extname: "webm",
      size: 125373973,
      length: "00:54:20",
      deprecated: false,
      date: "",
      authors: [""],
      needApps: false,
      apps: [],
      needModules: false,
      modules: [],
      rating: "0",
      chapters: [
        {
          id: 1776127833700,
          title: "Introduction",
          time: "00:00:00",
          icon: "bi-bookmark",
        },
        {
          id: 1776477844112,
          title: "Introduction to Tailwind CSS",
          time: "00:02:39",
          icon: "bi-bookmark",
        },
        {
          id: 1776478021477,
          title: "Tailwind Fundamentals: The Basics",
          time: "00:07:34",
          icon: "bi-bookmark",
        },
        {
          id: 1776478218975,
          title: "Margins &  Padding",
          time: "00:13:45",
          icon: "bi-bookmark",
        },
      ],
      keywords: ["Lopez", " burns"],
      notes: "",
    },
    {
      id: 1776019938353,
      file: "The TypeScript Course for JS Devs [K01hLNDdqg4].webm",
      description: "",
      path: "C:\\Videos\\2026\\The TypeScript Course for JS Devs [K01hLNDdqg4].webm",
      extname: "webm",
      size: 1712908458,
      length: "04:24:18",
      deprecated: false,
      date: "unknown",
      authors: ["Boot.Dev", "Web Dev Simplified"],
      needApps: false,
      apps: [],
      needModules: false,
      modules: [],
      rating: "2.5",
      chapters: [
        {
          id: 1776127865081,
          title: "Introduction",
          time: "00:00:00",
          icon: "bi-bookmark",
        },
        {
          id: 1777411741716,
          title: "IntroductionWhatever",
          time: "00:05:10",
          icon: "bi-bookmark",
        },
        {
          id: 1777411783737,
          title: "lastjghjklg",
          time: "01:59:11",
          icon: "bi-bookmark",
        },
        {
          id: 1777470630246,
          title: "Paused at last watched point.",
          time: "02:00:03",
          icon: "bi-pause-circle",
        },
        {
          id: 1777411753285,
          title: "temp",
          time: "03:01:30",
          icon: "bi-bookmark",
        },
      ],
      keywords: ["TypeScript", " JavaScript"],
      notes: "",
    },
    {
      id: 1776019938354,
      file: "TypeScript Full Course 2026 - Learn TypeScript in One Video [W3G4DuchKFY].webm",
      description: "",
      path: "C:\\Videos\\2026\\TypeScript Full Course 2026 - Learn TypeScript in One Video [W3G4DuchKFY].webm",
      extname: "webm",
      size: 1258775618,
      length: "05:30:04",
      deprecated: false,
      date: "",
      authors: [""],
      needApps: true,
      apps: [],
      needModules: true,
      modules: [],
      rating: 0,
      chapters: [
        {
          id: 1776127882751,
          title: "Introduction",
          time: "00:00:00",
          icon: "bi-bookmark",
        },
      ],
      keywords: ["TypeScript", " JavaScript"],
      notes: "",
    },
    {
      id: 1776019938355,
      file: "TypeScript in React - COMPLETE Tutorial (Crash Course) [TPACABQTHvM].webm",
      description: "",
      path: "C:\\Videos\\2026\\TypeScript in React - COMPLETE Tutorial (Crash Course) [TPACABQTHvM].webm",
      extname: "webm",
      size: 147926209,
      length: "00:53:21",
      deprecated: false,
      date: "",
      authors: [""],
      needApps: true,
      apps: [],
      needModules: true,
      modules: [],
      rating: 0,
      chapters: [
        {
          id: 1776127894438,
          title: "Introduction",
          time: "00:00:00",
          icon: "bi-bookmark",
        },
      ],
      keywords: ["TypeScript", " JavaScript"],
      notes: "",
    },
    {
      id: 1776975571862,
      file: "Using Git with Visual Studio Code (Official Beginner Tutorial)-i_23KUAEtUM.mp4",
      path: "C:\\Videos\\apps\\Using Git with Visual Studio Code (Official Beginner Tutorial)-i_23KUAEtUM.mp4",
      size: 25014640,
      length: "00:06:55",
      deprecated: false,
      date: "",
      description: "",
      authors: [""],
      needApps: false,
      apps: [],
      needModules: false,
      modules: [],
      rating: "0",
      notes: "",
      chapters: [
        {
          id: 17769755718563,
          title: "Introduction",
          time: "00:00:00",
          icon: "bi-bookmark",
        },
      ],
      keywords: [""],
      extname: "mp4",
    },
    {
      id: 1776975571864,
      file: "VS Code - Debugging-6cOsxaNC06c.mp4",
      path: "C:\\Videos\\apps\\VS Code - Debugging-6cOsxaNC06c.mp4",
      size: 16438500,
      length: "00:00:00",
      deprecated: false,
      date: "",
      description: "",
      authors: [],
      needApps: false,
      apps: [],
      needModules: true,
      modules: [],
      rating: 0,
      notes: "",
      chapters: [
        {
          id: 1776975571865,
          title: "Introduction",
          time: "00:00:00",
          icon: "bi-bookmark",
        },
      ],
      keywords: [],
      extname: "mp4",
    },
    {
      id: 1776019938356,
      file: "Vite Crash Course - Frontend Build Tool [do62-z3z6FM].webm",
      description: "Vite: A Frontend Build tool",
      path: "C:\\Videos\\2026\\Vite Crash Course - Frontend Build Tool [do62-z3z6FM].webm",
      extname: "webm",
      size: 106575393,
      length: "00:40:14",
      deprecated: false,
      date: "",
      authors: ["freecodecamp.org"],
      needApps: true,
      apps: [
        {
          id: 1777389559315,
          name: "Node.js",
          videoVersion: "20.19.0",
          versionAvailable: true,
        },
        {
          id: 1777389830689,
          name: "npm",
          videoVersion: "10.8.2",
          versionAvailable: true,
        },
      ],
      needModules: false,
      modules: [],
      rating: "0",
      chapters: [
        {
          id: 1776127906686,
          title: "Introduction",
          time: "00:00:00",
          icon: "bi-bookmark",
        },
        {
          id: 1777389154043,
          title: "Lesson 1: Welcome",
          time: "00:00:33",
          icon: "bi-bookmark",
        },
        {
          id: 1777389319643,
          title: "Lesson 2: Create your first React project with Vite",
          time: "00:02:49",
          icon: "bi-bookmark",
        },
        {
          id: 1777470224653,
          title: "Paused at last watched point.",
          time: "00:03:37",
          icon: "bi-pause-circle",
        },
        {
          id: 1777470231200,
          title: "Paused at last watched point.",
          time: "00:09:43",
          icon: "bi-pause-circle",
        },
        {
          id: 1777470238639,
          title: "Paused at last watched point.",
          time: "00:11:29",
          icon: "bi-pause-circle",
        },
      ],
      keywords: ["Vite", " Node.js"],
      notes: "",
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
    localMongoDbVideos: { mongo_uri: "mongodb://localhost:27017/videosDb" },
    serverMongoDbVideos: { mongo_uri: "mongodb://localhost:27017/videosDb" },
    app: { showHiddenVideos: true, showDeprecatedVideos: true },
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
  document.querySelector("#formChapter").reset();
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
  const id = Number(videoEl.getAttribute("data-video-id"));
  const len = userVideoData.watched.length;
  if (len === 0) {
    userVideoData.watched.unshift(id);
  } else if (len === maxWatched) {
    userVideoData.watched.shift();
  }
  const idx = _.indexOf(userVideoData.watched, id);
  if (idx !== -1) {
    userVideoData.watched.splice(idx, 1);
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
  $(`#selVideo`).append(`<option value="...">Select a video below</option>`);
  for (const vid of videosData.current) {
    const isFav = userVideoData.favorites.includes(vid.id);
    let favHtml = "";
    if (isFav) {
      favHtml = `<span>&#128150; </span>`;
    }
    if (!str || str === "All") {
      if (videosData.settings.app.showDeprecatedVideos) {
        $(`#selVideo`).append(
          `<option value="${vid.id}">${favHtml}${vid.file} - ${vid.length} - <span>&#11088;(${vid.rating})</span></option>`
        );
      } else if (!vid.deprecated) {
        $(`#selVideo`).append(
          `<option value="${vid.id}">${favHtml}${vid.file} - ${vid.length} - <span>&#11088;(${vid.rating})</span></option>`
        );
      }
    } else {
      if (showDeprecatedVideos) {
        if (findVideoWords(vid, str) === true) {
          $(`#selVideo`).append(
            `<option value="${vid.id}">${favHtml}${vid.file} - ${vid.length} - <span>&#11088;(${vid.rating})</span></option>`
          );
        }
      } else if (!vid.deprecated) {
        if (findVideoWords(vid, str) === true) {
          $(`#selVideo`).append(
            `<option value="${vid.id}">${favHtml}${vid.file} - ${vid.length} - <span>&#11088;(${vid.rating})</span></option>`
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
  $(`#ulRecentlyWatched`).append(
    `<li><div class="dropdown-header py-1 small">Recently Watched</div></li>`
  );
  for (let i = watched.length - 1; i >= 0; i--) {
    const video = getVideoData(Number(watched[i]));
    const title = filenameTitle(video.file);
    const html = [
      `<li id="liRecentlyWatched-${video.id}" class="d-inline-flex" data-rw-name="${title}" data-rw-id="${video.id}">`,
      `  <a class="dropdown-item py-0 small bi bi-eye me-1" href="#" onclick="loadVideo( {video.id})"> ${title}</a>`,
      `  <span class="bi bi-x-circle text-danger small me-1" onclick="deleteWatchedItems('item', ${video.id})"></span>`,
      `</li>`,
    ].join("");
    $(`#ulRecentlyWatched`).append(html);
  }
  $(`#ulRecentlyWatched`).append(
    `<li><span><hr class="dropdown-divider my-1"></li>`
  );
  const resetDeleteHtml = [
    `<li>`,
    `  <div class="dropdown-header py-1 small">Reset Watched List</div>`,
    `</li>`,
    `<li id="li-recycleRecentAll" data-dropdown-name="Vite"><a class="dropdown-item py-0 small bi bi-recycle ms-3" onclick="deleteWatchedItems('list', 0)" href="#"> Recycle All</a></li>`,
    // `<li id="li-deleteRecentFirst1" data-dropdown-name="Vite"><a class="dropdown-item py-0 small bi bi-1-circle ms-3" onclick="deleteWatchedItems('first',1)" href="#"> Delete First item in Recently Watched List</a></li>`,
    // `<li id="li-deleteRecentFirst2" data-dropdown-name="Vite"><a class="dropdown-item py-0 small bi bi-1-circle ms-3" onclick="deleteWatchedItems('first',2)" href="#"> Delete First 2 items in Recently Watched List</a></li>`,
    // `<li id="li-deleteRecentFirst5" data-dropdown-name="Vite"><a class="dropdown-item py-0 small bi bi-1-circle ms-3" onclick="deleteWatchedItems('first',5)" href="#"> Delete First 5 items in Recently Watched List</a></li>`,
    // `<li id="li-deleteRecentLast1" data-dropdown-name="Vite"><a class="dropdown-item py-0 small bi bi-1-square ms-3" onclick="deleteWatchedItems('last',1)" href="#"> Delete Last item in Recently Watched List</a></li>`,
    // `<li id="li-deleteRecentLast2" data-dropdown-name="Vite"><a class="dropdown-item py-0 small bi bi-2-square ms-3" onclick="deleteWatchedItems('last',2)" href="#"> Delete Last 2 items in Recently Watched List</a></li>`,
    // `<li id="li-deleteRecentLast5" data-dropdown-name="Vite"><a class="dropdown-item py-0 small bi bi-5-square ms-3" onclick="deleteWatchedItems('last',5)" href="#"> Delete Last 5 items in Recently Watched List</a></li>`,
  ].join("");
  $(`#ulRecentlyWatched`).append(resetDeleteHtml);
}
function convertUrl2Title() {
  let title = videoEl.currentSrc.replaceAll("%20", " ");
  title = videoEl.currentSrc
    .slice(title.lastIndexOf("/") + 1)
    .replaceAll("%20", " ");
  title = filenameTitle(title);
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
function deleteWatchedItems(op, id) {
  let watched = userVideoData.watched;
  if (op === "list") {
    userVideoData.watched = [];
  } else if (op === "item") {
    // console.log(`${op}: ${id}`);
    _.pull(userVideoData.watched, id);
  }
  //  else if (op === "first") {
  //   for (let i = 0; i < range; i++) {
  //     userVideoData.watched.pop();
  //   }
  // } else if (op === "last") {
  //   for (let i = 0; i < range; i++) {
  //     userVideoData.watched.shift();
  //   }
  // }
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
  let chapterNotes = document.querySelector("#inpChapterNotes");

  if (
    video.chapters[chapIdx].notes !== "" &&
    video.chapters[chapIdx].notes !== undefined
  ) {
    chapterNotes.value = video.chapters[chapIdx].notes;
  } else {
    document.querySelector("#inpChapterNotes").value = "";
  }

  document.querySelector(`#inpVideoTime`).value = chapter.time;
}
function editVideoData(id) {
  let video = getVideoData(id);
  document.querySelector("#formEditVideoData").reset();
  $("#tbodyApps").empty();
  $("#tbodyMods").empty();
  video.needApps = video.apps.length === 0 ? false : true;
  video.needModules = video.modules.length === 0 ? false : true;
  const videoLength = formatTime(videoEl.duration);
  if (
    video.length === "" ||
    video.length === "00:00:00" ||
    video.length.includes("NaN")
  ) {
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
  inpRating.value = video.rating;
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
  let result = false,
    keywords = [],
    words = [];
  str = spaceAfterCapitalized(str.trim());
  str = str.toLowerCase();
  switch (str) {
    case "java script":
      words = ["javascript"];
      break;

    case "material ui":
      words = ["material ui"];
      break;

    case "node .js":
      words = ["node", "node.js"];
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
  video.keywords.forEach((item) => {
    if (item !== "") {
      keywords.push(item.toLowerCase().trim());
    }
  });
  words.forEach((word) => {
    if (video.file.toLowerCase().includes(word)) {
      result = true;
    }
  });

  if (keywords.length !== 0) {
    keywords.forEach((item) => {
      words.forEach((word) => {
        if (item !== "" && item.includes(word)) {
          result = true;
        }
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
  let chapIcon, chapIconColor;
  // const chaptersCount = video.chapters.length;
  $("#spanChaptersCount").html(video.chapters.length);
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
      `    <div id="divChapterCol-${chapter.id}" class="col-sm-10dot5 hstack px-0">`,
      `      <div id="divChapterText-${chapter.id}" class="list-group-item border-0 py-0 px-1 bg-transparent text-secondary pe-0 small"`,
      `        style="cursor:pointer;" onclick="seekToTime('${chapter.time}')">`,
      `      </div>`,
      `    </div>`,
      `    <div class="col-sm-1 d-inline-flex">`,
      `      <div class="list-group-item border-0 py-0 bg-transparent text-secondary bi bi-pencil-square small px-0 me-2 pointer"`,
      `         data-bs-toggle="offcanvas" data-bs-target="#setChapter" onclick="editChapter(${video.id},${chapter.id})"></div>`,
      `      <div class="list-group-item border-0 py-0 bg-transparent text-danger bi bi-x-circle small px-0"`,
      `        onclick="deleteChapter(${video.id},${chapter.id})">`,
      `      <div>`,
    ].join("");
    $("#divVideoChapters").append(chapLink);
    $(`#divChapterText-${chapter.id}`).append(
      `<span class="bi ${chapIcon} me-1 ${chapIconColor} fs-6"></span>`
    );
    $(`#divChapterText-${chapter.id}`).append(
      `${chapter.title} - ${chapter.time}`
    );
    if (chapter.notes !== "" && chapter.notes !== undefined) {
      $(`#divChapterCol-${chapter.id}`).append(
        `<span class="bi bi-file-text text-warning mx-1" data-bs-toggle="offcanvas" data-bs-target="#setChapter" onclick="editChapter(${video.id},${chapter.id})"></span>`
      );
    }
  }
}
function loadVideo(id) {
  const video = _.find(videosData.current, { id: id });
  $(`#liVideoTitle`).empty().html(filenameTitle(video.file));
  setRating(video.rating);
  // Set favorite
  const favIcon = document.querySelector("#divFavorite");
  if (userVideoData.favorites.includes(id)) {
    if (favIcon.classList.contains("bi-heart")) {
      favIcon.classList.remove("bi-heart");
      favIcon.classList.add("bi-heart-fill");
    }
  } else {
    if (favIcon.classList.contains("bi-heart-fill")) {
      favIcon.classList.remove("bi-heart-fill");
      favIcon.classList.add("bi-heart");
    }
  }
  let srcPath = video.path;
  let srcArr = srcPath.split("\\");
  srcArr = srcArr.slice(srcArr.indexOf("Videos") + 1);
  let str = "";
  for (let i = 0; i < srcArr.length; i++) {
    str += `/${srcArr[i]}`;
  }
  const src = `http://localhost:3210/videos${str}`;
  $("#sourceVideo").attr("src", src).attr("type", `video/${video.extname}`);
  $("#video").attr("data-video-id", id);
  document.getElementById("video").load();
  document.getElementById("video").playbackRate = inpPlaybackRate.value;
  loadChapters(video);
}
function seekToTime(timeString) {
  const [hours, minutes, seconds] = timeString.split(":").map(Number);
  // Convert to seconds (26:05 = 26 * 60 + 5 = 1565 seconds)
  const totalSeconds = hours * 3600 + minutes * 60 + seconds;
  // Seek to the time (this may not work perfectly on all browsers)
  videoEl.currentTime = totalSeconds;
}
function setFavorite() {
  const favIcon = document.querySelector("#divFavorite");
  const favorite = Number(videoEl.getAttribute("data-video-id"));

  if (favIcon.classList.contains("bi-heart")) {
    favIcon.classList.remove("bi-heart");
    favIcon.classList.add("bi-heart-fill");
    userVideoData.favorites.push(favorite);
  } else {
    favIcon.classList.remove("bi-heart-fill");
    favIcon.classList.add("bi-heart");
    _.pull(userVideoData.favorites, favorite);
  }

  LocalStorageMod({
    name: "userVideoData",
    action: "set",
    data: userVideoData,
  });
  buildSelect();
}
function setFile(x) {
  fs.writeFileSync("../data/videos.json", JSON.stringify(videos.data, null, 2));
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
        `<div id="liVideoRating5" class="nav-item ps-1 bi bi-star text-warning"></div>`,
      ].join("");
      break;
    case "0.5":
      videoStars = [
        `<div id="liVideoRating1" class="nav-item ps-1 bi bi-star-half text-warning"></div>`,
        `<div id="liVideoRating2" class="nav-item ps-1 bi bi-star text-warning"></div>`,
        `<div id="liVideoRating3" class="nav-item ps-1 bi bi-star text-warning"></div>`,
        `<div id="liVideoRating4" class="nav-item ps-1 bi bi-star text-warning"></div>`,
        `<div id="liVideoRating5" class="nav-item ps-1 bi bi-star text-warning"></div>`,
      ].join("");
      break;
    case "1":
      videoStars = [
        `<div id="liVideoRating1" class="nav-item ps-1 bi bi-star-fill text-warning"></div>`,
        `<div id="liVideoRating2" class="nav-item ps-1 bi bi-star text-warning"></div>`,
        `<div id="liVideoRating3" class="nav-item ps-1 bi bi-star text-warning"></div>`,
        `<div id="liVideoRating4" class="nav-item ps-1 bi bi-star text-warning"></div>`,
        `<div id="liVideoRating5" class="nav-item ps-1 bi bi-star text-warning"></div>`,
      ].join("");
      break;
    case "1.5":
      videoStars = [
        `<div id="liVideoRating1" class="nav-item ps-1 bi bi-star-fill text-warning"></div>`,
        `<div id="liVideoRating2" class="nav-item ps-1 bi bi-star-half text-warning"></div>`,
        `<div id="liVideoRating3" class="nav-item ps-1 bi bi-star text-warning"></div>`,
        `<div id="liVideoRating4" class="nav-item ps-1 bi bi-star text-warning"></div>`,
        `<div id="liVideoRating5" class="nav-item ps-1 bi bi-star text-warning"></div>`,
      ].join("");
      break;
    case "2":
      videoStars = [
        `<div id="liVideoRating1" class="nav-item ps-1 bi bi-star-fill text-warning"></div>`,
        `<div id="liVideoRating2" class="nav-item ps-1 bi bi-star-fill text-warning"></div>`,
        `<div id="liVideoRating3" class="nav-item ps-1 bi bi-star text-warning"></div>`,
        `<div id="liVideoRating4" class="nav-item ps-1 bi bi-star text-warning"></div>`,
        `<div id="liVideoRating5" class="nav-item ps-1 bi bi-star text-warning"></div>`,
      ].join("");
      break;
    case "2.5":
      videoStars = [
        `<div id="liVideoRating1" class="nav-item ps-1 bi bi-star-fill text-warning"></div>`,
        `<div id="liVideoRating2" class="nav-item ps-1 bi bi-star-fill text-warning"></div>`,
        `<div id="liVideoRating3" class="nav-item ps-1 bi bi-star-half text-warning"></div>`,
        `<div id="liVideoRating4" class="nav-item ps-1 bi bi-star text-warning"></div>`,
        `<div id="liVideoRating5" class="nav-item ps-1 bi bi-star text-warning"></div>`,
      ].join("");
      break;
    case "3":
      videoStars = [
        `<div id="liVideoRating1" class="nav-item ps-1 bi bi-star-fill text-warning"></div>`,
        `<div id="liVideoRating2" class="nav-item ps-1 bi bi-star-fill text-warning"></div>`,
        `<div id="liVideoRating3" class="nav-item ps-1 bi bi-star-fill text-warning"></div>`,
        `<div id="liVideoRating4" class="nav-item ps-1 bi bi-star text-warning"></div>`,
        `<div id="liVideoRating5" class="nav-item ps-1 bi bi-star text-warning"></div>`,
      ].join("");
      break;
    case "3.5":
      videoStars = [
        `<div id="liVideoRating1" class="nav-item ps-1 bi bi-star-fill text-warning"></div>`,
        `<div id="liVideoRating2" class="nav-item ps-1 bi bi-star-fill text-warning"></div>`,
        `<div id="liVideoRating3" class="nav-item ps-1 bi bi-star-fill text-warning"></div>`,
        `<div id="liVideoRating4" class="nav-item ps-1 bi bi-star-half text-warning"></div>`,
        `<div id="liVideoRating5" class="nav-item ps-1 bi bi-star text-warning"></div>`,
      ].join("");
      break;
    case "4":
      videoStars = [
        `<div id="liVideoRating1" class="nav-item ps-1 bi bi-star-fill text-warning"></div>`,
        `<div id="liVideoRating2" class="nav-item ps-1 bi bi-star-fill text-warning"></div>`,
        `<div id="liVideoRating3" class="nav-item ps-1 bi bi-star-fill text-warning"></div>`,
        `<div id="liVideoRating4" class="nav-item ps-1 bi bi-star-fill text-warning"></div>`,
        `<div id="liVideoRating5" class="nav-item ps-1 bi bi-star text-warning"></div>`,
      ].join("");
      break;
    case "4.5":
      videoStars = [
        `<div id="liVideoRating1" class="nav-item ps-1 bi bi-star-fill text-warning"></div>`,
        `<div id="liVideoRating2" class="nav-item ps-1 bi bi-star-fill text-warning"></div>`,
        `<div id="liVideoRating3" class="nav-item ps-1 bi bi-star-fill text-warning"></div>`,
        `<div id="liVideoRating4" class="nav-item ps-1 bi bi-star-fill text-warning"></div>`,
        `<div id="liVideoRating5" class="nav-item ps-1 bi bi-star-half text-warning"></div>`,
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
function setUrl(path) {
  // `http://localhost:3210/videos/${video.file}`;
  let url = `http://localhost:3210/videos/`;
  // let ;
  // let dirs=`${pathObj.dir.replace('C:\\Videos\\','')}`;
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
  if (typeof str !== "string" || str.trim() === "") {
    return str; // Return the original value if it's not a valid string
  }

  let result = str.charAt(0); // Start with the first character
  for (let i = 1; i < str.length; i++) {
    if (
      str[i] === str[i].toUpperCase() &&
      str[i - 1] !== str[i - 1].toUpperCase()
    ) {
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
  const chapterNotes = document.getElementById("inpChapterNotes").value;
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
  if (chapterNotes !== "" && chapterNotes !== undefined) {
    chapter.notes = chapterNotes;
  }

  let notes = document.querySelector("#inpChapterNotes");
  if (notes.value !== "") chapter.notes = notes.value;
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
  // Show deprecated videos
  videosData.settings.app.showDeprecatedVideos = document.querySelector(
    "#inpShowDeprecatedVideos"
  ).checked;
  showDeprecatedVideos = videosData.settings.app.showDeprecatedVideos;

  // videoData
  LocalStorageMod({
    name: "videos",
    action: "set",
    data: videosData,
  });

  // Set playback rate
  userVideoData.settings.playbackRate =
    document.querySelector("#inpPlaybackRate").value;
  videoEl.playbackRate = document.querySelector("#inpPlaybackRate").value;

  LocalStorageMod({
    name: "userVideoData",
    action: "set",
    data: userVideoData,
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
  // Set show deprecated videos value
  showDeprecatedVideos = videosData.settings.app.showDeprecatedVideos;

  userVideoData = LocalStorageMod({
    name: "userVideoData",
    action: "get",
    data: initialUserVideoData,
  });
  // Set playback rate value
  inpPlaybackRate.value = userVideoData.settings.playbackRate;
  spanPlaybackRate.innerHTML = inpPlaybackRate.value;

  buildSelect();
  buildWatchedMenu();
}
videoEl.addEventListener("play", () => {
  addVideo2Watched();
  // currentTime = formatTime(videoEl.currentTime);
  // const src = videoEl.currentSrc
  //   .slice(
  //     videoEl.currentSrc.lastIndexOf("/") + 1,
  //     videoEl.currentSrc.lastIndexOf(".")
  //   )
  //   .replaceAll("%20", " ");
  // console.log(`Video ${src} started. Current time: ${currentTime}`);
});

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
