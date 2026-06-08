## Manage Video History and Watched Operations
- - -
###	Select a video  *(#selVideo)*
  -	**If** a video is *already* loaded:
     -	Adds videoEl.currentTime to userVideoData.history[id].lastPlayedTime
  - Loads selected video
 
### Play a video
  -	**If** id *matches* most recent history entry, *updates video history object*:
>    - dateTime (Date.now())
  - **Else** id *doesn’t match* most recent history entry, *adds a new video history object:*
>    - id
>    - dateTime (Date.now())
>    - lastPlayedTime (videoEl.currentTime)
>    - startPlayTime (videoEl.currentTime)

###	eventHandlers pause, end, a video
  -	Updates video to history
    - id
    - dateTime (Date.now())
    - lastPlayedTime (videoEl.currentTime)
    - startPlayTime (videoEl.currentTime)

#### To do:
- check on update history when deleting items from Most Recently Watched menu... what happens, or doesn't happen 
