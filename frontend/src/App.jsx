// App.jsx — root component
//
// In React, one component owns all the shared state and passes it down via
// props to child components.  That component is usually called App.
//
// Why this pattern?
//   • A single source of truth — when a video is updated in MongoDB the same
//     change is reflected everywhere (the selector, the chapter list, the edit
//     modal) because they all read from the same `videos` state array.
//   • Predictable data flow — data flows DOWN via props, events flow UP via
//     callback functions.  You always know where a value comes from.
//
// State managed here:
//   videos        — full catalog from MongoDB
//   userData      — user preferences from MongoDB (favorites, history, watched)
//   selectedVideoId — numeric id of the currently loaded video
//   filterTag     — active filter ("All", "React", "Node.js", …)
//   searchTerm    — text entered in the search box
//   chapterForm   — { mode: "add"|"edit", chapter: null|chapterObj }
//   addAppModType — "app"|"mod" for the AppMod modal
//   settings      — { playbackRate, showDeprecatedVideos, bookmarkView }

import { useState, useEffect, useRef, useCallback, useMemo } from "react";
import _ from "lodash";

import { videosApi, userDataApi } from "./services/api";
import { formatTime } from "./utils/timeUtils";
import { filterVideos } from "./utils/videoUtils";

import Navbar from "./components/Navbar";
import VideoPlayer, { VideoToolbar } from "./components/VideoPlayer";
import ChapterList from "./components/ChapterList";
import ChapterForm from "./components/ChapterForm";
import VideoEditModal from "./components/VideoEditModal";
import SettingsModal from "./components/SettingsModal";
import AppModModal from "./components/AppModModal";

// ─── defaults ────────────────────────────────────────────────────────────────
const DEFAULT_USER_DATA = {
  favorites: [],
  history:   [],
  watched:   [],
  // showDeprecatedVideos defaults to true so all videos are visible on first load,
  // matching the original app behaviour where most seed data is marked deprecated.
  settings:  { playbackRate: 1, showDeprecatedVideos: true, bookmarkView: "all" },
};
const MAX_WATCHED = 15;

// ─── App ─────────────────────────────────────────────────────────────────────
export default function App() {
  // ── state ──────────────────────────────────────────────────────────────────
  const [videos,          setVideos]          = useState([]);
  const [videosLoading,   setVideosLoading]   = useState(true);
  const [userData,        setUserData]        = useState(DEFAULT_USER_DATA);
  const [selectedVideoId, setSelectedVideoId] = useState(null);
  const [filterTag,       setFilterTag]       = useState("All");
  const [searchTerm,      setSearchTerm]      = useState("");
  const [settings,        setSettings]        = useState(DEFAULT_USER_DATA.settings);

  // Chapter form state: which mode and which chapter (null = add)
  const [chapterFormMode,  setChapterFormMode]  = useState("add");
  const [editingChapter,   setEditingChapter]   = useState(null);

  // App/Mod modal state
  const [addAppModType,    setAddAppModType]    = useState("app");

  // ── refs ───────────────────────────────────────────────────────────────────
  // videoRef is forwarded to VideoPlayer so we can read currentTime from here
  const videoRef = useRef(null);

  // ── derived state ──────────────────────────────────────────────────────────
  // useMemo caches this calculation — it only re-runs when its dependencies
  // change, avoiding re-filtering the whole list on every keystroke.
  const selectedVideo = useMemo(
    () => videos.find((v) => v.id === selectedVideoId) ?? null,
    [videos, selectedVideoId]
  );

  const isFavorite = useMemo(
    () => userData.favorites.includes(selectedVideoId),
    [userData.favorites, selectedVideoId]
  );

  // Current playback time as "HH:MM:SS" (for the chapter form)
  const currentTimeStr = () =>
    videoRef.current ? formatTime(videoRef.current.currentTime) : "00:00:00";

  // ── data loading ───────────────────────────────────────────────────────────
  // useEffect with an empty [] dependency array runs exactly once after the
  // first render — equivalent to the original `init()` in DOMContentLoaded.
  useEffect(() => {
    const load = async () => {
      try {
        const [vRes, uRes] = await Promise.all([
          videosApi.getAll(),
          userDataApi.get(),
        ]);
        if (vRes.data.success) setVideos(vRes.data.data);
        if (uRes.data.success) {
          const ud = uRes.data.data;
          setUserData(ud);
          setSettings(ud.settings ?? DEFAULT_USER_DATA.settings);
        }
      } catch (err) {
        console.error("Failed to load data:", err.message);
      } finally {
        setVideosLoading(false);
      }
    };
    load();
  }, []);

  // ── user data persistence helper ──────────────────────────────────────────
  // Merges partial changes into userData and persists them to the API.
  // useCallback memoizes the function so it isn't recreated on every render.
  const persistUserData = useCallback(async (changes) => {
    const next = _.merge({}, userData, changes);
    setUserData(next);
    try {
      await userDataApi.update(changes);
    } catch (err) {
      console.error("Failed to save user data:", err.message);
    }
  }, [userData]);

  // ── video catalog persistence helper ─────────────────────────────────────
  const persistVideo = useCallback(async (updatedVideo) => {
    // Optimistic update: update the local state immediately …
    setVideos((prev) =>
      prev.map((v) => (v._id === updatedVideo._id ? updatedVideo : v))
    );
    try {
      // … then sync with MongoDB
      await videosApi.update(updatedVideo._id, updatedVideo);
    } catch (err) {
      console.error("Failed to save video:", err.message);
    }
  }, []);

  // ── handlers ───────────────────────────────────────────────────────────────

  // Called when the user selects a video from the dropdown
  const handleVideoSelect = (numericId) => {
    // If another video was playing, save its position before switching
    if (videoRef.current && selectedVideoId) {
      saveCurrentPosition();
    }
    setSelectedVideoId(numericId);
    addToHistory(numericId);
  };

  // Save the current playback position to history
  const saveCurrentPosition = () => {
    const el = videoRef.current;
    if (!el || !selectedVideoId) return;
    const entry = {
      id:             selectedVideoId,
      lastPlayedTime: formatTime(el.currentTime),
      duration:       formatTime(el.duration || 0),
      dateTime:       Date.now(),
    };
    updateHistory(entry);
  };

  // Add video to history (and recently-watched list)
  const addToHistory = (numericId) => {
    // Remove existing entry so we can re-insert at the end (most-recent)
    const newHistory = userData.history.filter((h) => h.id !== numericId);
    newHistory.push({ id: numericId, lastPlayedTime: "", duration: "", dateTime: Date.now() });

    const newWatched = userData.watched.filter((w) => w.id !== numericId);
    if (newWatched.length >= MAX_WATCHED) newWatched.shift();
    newWatched.push({ id: numericId, lastPlayedTime: "", duration: "", dateTime: Date.now() });

    persistUserData({ history: newHistory, watched: newWatched });
  };

  const updateHistory = (entry) => {
    const newHistory = userData.history.map((h) =>
      h.id === entry.id ? { ...h, ...entry } : h
    );
    const newWatched = userData.watched.map((w) =>
      w.id === entry.id ? { ...w, ...entry } : w
    );
    persistUserData({ history: newHistory, watched: newWatched });
  };

  // ── video player events ──────────────────────────────────────────────────

  const handlePlay = (currentTime, duration) => {
    if (!selectedVideoId) return;
    updateHistory({
      id:             selectedVideoId,
      lastPlayedTime: formatTime(currentTime),
      duration:       formatTime(duration || 0),
      dateTime:       Date.now(),
    });
  };

  const handlePause = (currentTime, duration) => {
    if (!selectedVideoId) return;
    updateHistory({
      id:             selectedVideoId,
      lastPlayedTime: formatTime(currentTime),
      duration:       formatTime(duration || 0),
      dateTime:       Date.now(),
    });
  };

  // ── chapter handlers ─────────────────────────────────────────────────────

  const handleSeek = (timeString) => {
    const [h, m, s] = timeString.split(":").map(Number);
    if (videoRef.current) videoRef.current.currentTime = h * 3600 + m * 60 + s;
  };

  const handleAddChapter = () => {
    videoRef.current?.pause();
    setChapterFormMode("add");
    setEditingChapter(null);
  };

  const handleEditChapter = (chapter) => {
    setChapterFormMode("edit");
    setEditingChapter(chapter);
  };

  const handleDeleteChapter = async (chapter) => {
    if (!selectedVideo) return;
    const updated = {
      ...selectedVideo,
      chapters: selectedVideo.chapters.filter((c) => c.id !== chapter.id),
    };
    await persistVideo(updated);
  };

  const handlePauseChapter = async () => {
    const el = videoRef.current;
    if (!el || !selectedVideo) return;
    el.pause();
    const chapter = {
      id:        Date.now(),
      title:     "Paused video.",
      time:      formatTime(el.currentTime),
      icon:      "bi-pause-circle",
      iconColor: "text-cyan",
      notes:     "",
    };
    const updated = {
      ...selectedVideo,
      chapters: _.sortBy([...selectedVideo.chapters, chapter], "time"),
    };
    await persistVideo(updated);
  };

  const handleChapterSubmit = async (chapterData, mode) => {
    if (!selectedVideo) return;
    let newChapters;
    if (mode === "edit") {
      newChapters = selectedVideo.chapters.map((c) =>
        c.id === chapterData.id ? chapterData : c
      );
    } else {
      newChapters = [...selectedVideo.chapters, chapterData];
    }
    const updated = {
      ...selectedVideo,
      chapters: _.sortBy(newChapters, "time"),
    };
    await persistVideo(updated);
  };

  // ── favorite handler ─────────────────────────────────────────────────────

  const handleFavorite = () => {
    if (!selectedVideoId) return;
    const favs = userData.favorites.includes(selectedVideoId)
      ? userData.favorites.filter((id) => id !== selectedVideoId)
      : [...userData.favorites, selectedVideoId];
    persistUserData({ favorites: favs });
  };

  // ── video edit handlers ───────────────────────────────────────────────────

  const handleVideoEditSubmit = async (changes) => {
    if (!selectedVideo) return;
    await persistVideo({ ...selectedVideo, ...changes });
  };

  const handleAddApp = () => setAddAppModType("app");
  const handleAddMod = () => setAddAppModType("mod");

  const handleAppModSubmit = async (entry) => {
    if (!selectedVideo) return;
    const key = addAppModType === "app" ? "apps" : "modules";
    const needKey = addAppModType === "app" ? "needApps" : "needModules";
    const updated = {
      ...selectedVideo,
      [key]:    _.sortBy([...selectedVideo[key], entry], "name"),
      [needKey]: true,
    };
    await persistVideo(updated);
  };

  const handleDeleteApp = async (appId) => {
    if (!selectedVideo) return;
    const apps = selectedVideo.apps.filter((a) => a.id !== appId);
    await persistVideo({ ...selectedVideo, apps, needApps: apps.length > 0 });
  };

  const handleDeleteMod = async (modId) => {
    if (!selectedVideo) return;
    const modules = selectedVideo.modules.filter((m) => m.id !== modId);
    await persistVideo({ ...selectedVideo, modules, needModules: modules.length > 0 });
  };

  // ── settings handler ─────────────────────────────────────────────────────

  const handleSettingsSubmit = (newSettings) => {
    setSettings(newSettings);
    persistUserData({ settings: newSettings });
    if (videoRef.current) videoRef.current.playbackRate = newSettings.playbackRate;
  };

  // ── watched handlers ─────────────────────────────────────────────────────

  const handleWatchedLoad = (numericId) => handleVideoSelect(numericId);

  const handleWatchedDelete = (numericId) => {
    persistUserData({ watched: userData.watched.filter((w) => w.id !== numericId) });
  };

  const handleWatchedClear = () => {
    persistUserData({ watched: [] });
  };

  // ── render ────────────────────────────────────────────────────────────────
  return (
    <>
      <Navbar
        videos={videos}
        userData={userData}
        settings={settings}
        filterTag={filterTag}
        searchTerm={searchTerm}
        selectedVideoId={selectedVideoId}
        onFilter={setFilterTag}
        onSearch={setSearchTerm}
        onVideoSelect={handleVideoSelect}
        onWatchedLoad={handleWatchedLoad}
        onWatchedDelete={handleWatchedDelete}
        onWatchedClear={handleWatchedClear}
      />

      {videosLoading && (
        <div className="alert alert-info m-2">Loading videos from database…</div>
      )}

      <div className="row col-x m-0 p-0">
        {/* Left — video player */}
        <VideoPlayer
          ref={videoRef}
          video={selectedVideo}
          isFavorite={isFavorite}
          userData={userData}
          playbackRate={settings.playbackRate}
          onFavorite={handleFavorite}
          onAddChapter={handleAddChapter}
          onPauseChapter={handlePauseChapter}
          onEditVideo={() => {}}
          onPlay={handlePlay}
          onPause={handlePause}
        />

        {/* Right — toolbar + chapter list */}
        <div className="col-rs ms-1 p-0">
          <VideoToolbar
            video={selectedVideo}
            isFavorite={isFavorite}
            videoRef={videoRef}
            onFavorite={handleFavorite}
            onAddChapter={handleAddChapter}
            onPauseChapter={handlePauseChapter}
            onEditVideo={() => {}}
          />
          <hr className="m-1" />
          <div className="hstack">
            <h6 className="ms-2">
              Chapters (<span className="text-info mx-1 small">
                {selectedVideo?.chapters.length ?? 0}
              </span>)
            </h6>
          </div>
          <ChapterList
            video={selectedVideo}
            onSeek={handleSeek}
            onEdit={handleEditChapter}
            onDelete={handleDeleteChapter}
          />
        </div>

        {/* ── Modals & offcanvas ───────────────────────────────────────── */}
        <SettingsModal
          settings={settings}
          onSubmit={handleSettingsSubmit}
        />

        {/* Chapter form offcanvas — slides down from the top */}
        <ChapterForm
          editingChapter={chapterFormMode === "edit" ? editingChapter : null}
          currentTime={currentTimeStr()}
          onSubmit={handleChapterSubmit}
        />

        <VideoEditModal
          video={selectedVideo}
          onSubmit={handleVideoEditSubmit}
          onAddApp={handleAddApp}
          onAddMod={handleAddMod}
          onDeleteApp={handleDeleteApp}
          onDeleteMod={handleDeleteMod}
        />

        <AppModModal
          type={addAppModType}
          videoTitle={selectedVideo ? selectedVideo.file : ""}
          onSubmit={handleAppModSubmit}
        />
      </div>
    </>
  );
}
