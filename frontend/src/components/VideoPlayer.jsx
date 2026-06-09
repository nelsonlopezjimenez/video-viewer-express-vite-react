// VideoPlayer.jsx
//
// Manages the <video> element and the control toolbar.
//
// Key React concepts here:
//   • useRef — gives us direct access to the <video> DOM node so we can call
//     its imperative methods (.play(), .pause(), .load(), .currentTime = ...).
//     useRef is the escape hatch from React's declarative model for cases where
//     you truly need to touch the DOM.
//   • useEffect with [video] dependency — runs the side-effect of loading a new
//     source whenever the selected video changes.
//   • forwardRef — because App.jsx also needs the videoRef (to read currentTime
//     when saving chapters), we use forwardRef to "forward" the ref up.

import { useEffect, forwardRef } from "react";
import StarRating from "./StarRating";
import { getVideoSrc, filenameTitle } from "../utils/videoUtils";
import { formatDecimalTime } from "../utils/timeUtils";

/**
 * Props:
 *   video          {object|null}  currently selected video document
 *   isFavorite     {boolean}
 *   userData       {object}       needed to look up lastPlayedTime
 *   playbackRate   {number}
 *   onFavorite     {function}     toggle favorite
 *   onAddChapter   {function}     open offcanvas to add a chapter
 *   onPauseChapter {function}     save current position as a chapter
 *   onEditVideo    {function}     open edit modal
 *   onPlay         {function}     onPlay(currentTime, duration)
 *   onPause        {function}     onPause(currentTime, duration)
 */
const VideoPlayer = forwardRef(function VideoPlayer(
  { video, isFavorite, userData, playbackRate, onFavorite, onAddChapter, onPauseChapter, onEditVideo, onPlay, onPause },
  videoRef
) {
  // When the selected video changes, load the new src and seek to resume point
  useEffect(() => {
    const el = videoRef?.current;
    if (!video || !el) return;

    el.src = getVideoSrc(video);
    el.load();

    const resume = () => {
      // Look up last played time from history
      const entry = userData.history.find((h) => h.id === video.id);
      if (entry?.lastPlayedTime) {
        el.currentTime = formatDecimalTime(entry.lastPlayedTime);
      }
      el.playbackRate = playbackRate;
    };

    // 'canplay' fires once the browser has enough data to start playing
    el.addEventListener("canplay", resume, { once: true });
    return () => el.removeEventListener("canplay", resume);
  }, [video]);        // eslint-disable-line react-hooks/exhaustive-deps
  // Note: intentionally omitting userData and playbackRate from deps so we only
  // re-seek when the *video itself* changes, not on every rate/data change.

  // Sync playback rate without reloading the video
  useEffect(() => {
    if (videoRef?.current) videoRef.current.playbackRate = playbackRate;
  }, [playbackRate]);

  const skip = (seconds) => {
    if (!videoRef?.current) return;
    videoRef.current.currentTime = Math.max(0, videoRef.current.currentTime + seconds);
  };

  return (
    <div className="col-ls p-0">
      {/* Title bar with rating */}
      <div className="nav">
        <StarRating rating={video?.rating ?? 0} />
        <li className="nav-item ps-1 text-center pe-1 text-info">
          {video ? filenameTitle(video.file) : "Select a video above"}
        </li>
      </div>

      {/* HTML5 video element */}
      <video
        id="video"
        ref={videoRef}
        width="100%"
        height="auto"
        controls
        data-video-id={video?.id ?? ""}
        onPlay={() => {
          const el = videoRef?.current;
          if (el) onPlay(el.currentTime, el.duration);
        }}
        onPause={() => {
          const el = videoRef?.current;
          if (el) onPause(el.currentTime, el.duration);
        }}
      >
        Your browser does not support the video tag.
      </video>
    </div>
  );
});

export default VideoPlayer;

// ---- SidePanel toolbar — exported separately so App.jsx can compose it ----

/**
 * The toolbar sits above the chapter list in the right panel.
 * Props mirror VideoPlayer plus chapter-related callbacks.
 */
export function VideoToolbar({
  video,
  isFavorite,
  onFavorite,
  onAddChapter,
  onPauseChapter,
  onEditVideo,
  videoRef,
}) {
  const skip = (seconds) => {
    if (!videoRef?.current) return;
    videoRef.current.currentTime = Math.max(0, videoRef.current.currentTime + seconds);
  };

  return (
    <div id="divToolbar" className="hstack">
      {/* Add chapter (opens offcanvas) */}
      <button
        id="btnSetChapter"
        className="btn btn-primary bi bi-bookmark-plus ms-1 mt-1 me-1 py-0 px-0 small"
        accessKey="a"
        type="button"
        data-bs-toggle="offcanvas"
        data-bs-target="#setChapter"
        aria-controls="setChapter"
        onClick={onAddChapter}
      />

      {/* Pause + save position */}
      <button
        id="btnPause"
        className="btn bi bi-pause-circle text-cyan mx-0 mt-1 me-1 py-0 px-1 fs-4"
        accessKey="p"
        type="button"
        onClick={onPauseChapter}
        title="Set last watched point (alt-p)"
      />

      {/* Skip buttons */}
      {[
        { id: "btnSkipBack30", icon: "bi-skip-backward", secs: -30, key: "." },
        { id: "btnSkipBack10", icon: "bi-skip-start",    secs: -10, key: "[" },
        { id: "btnSkipFwd10",  icon: "bi-skip-end",      secs:  10, key: "]" },
        { id: "btnSkipFwd30",  icon: "bi-skip-forward",  secs:  30, key: "/" },
      ].map(({ id, icon, secs, key }) => (
        <button
          key={id}
          id={id}
          className={`btn text-secondary bi ${icon} mx-0 mt-1 py-0 px-0 fs-4`}
          accessKey={key}
          type="button"
          onClick={() => skip(secs)}
        />
      ))}

      {/* Edit video metadata */}
      <button
        id="btnEditVideoData"
        className="btn text-secondary bi bi-pencil-square mx-0 mt-1 py-0 px-0 fs-4"
        accessKey="e"
        type="button"
        data-bs-toggle="modal"
        data-bs-target="#editVideoData"
        onClick={() => video && onEditVideo(video)}
        disabled={!video}
      />

      {/* Favorite toggle */}
      <div
        id="divFavorite"
        className={`bi ${isFavorite ? "bi-heart-fill" : "bi-heart"} text-danger ms-2 mt-1 fs-5`}
        style={{ cursor: "pointer" }}
        onClick={onFavorite}
      />

      {/* Star rating display */}
      <div id="divRating" className="navbar-nav ms-2 mb-lg-0 flex-row">
        <StarRating rating={video?.rating ?? 0} />
      </div>
    </div>
  );
}
