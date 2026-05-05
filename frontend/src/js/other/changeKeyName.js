import _ from 'lodash';

// Assuming videosData.current is an array of objects like this:
// [
//   { title: 'Video 1', showHidden: true },
//   { title: 'Video 2', showHidden: false }
// ]

// Function to rename keys
function renameShowHiddenToDeprecated(videosData) {
  // Use lodash's map to iterate over the array and modify each object
  return videosData.map(video => {
    // Use lodash's assign to create a new object with the renamed key
    //  and avoid modifying the original object directly.
    return _.assign({}, video, { deprecated: video.showHidden });

    // Alternatively, you could use _.cloneDeep to create a deep copy
    // and then modify the copy.  This is often preferred
    // to avoid side effects.  However, for this simple case, assign is fine.
    // return _.cloneDeep(video).set('deprecated', video.showHidden);
  });
}

// Example usage:
const videosData = [
  { title: 'Video 1', showHidden: true },
  { title: 'Video 2', showHidden: false },
  { title: 'Video 3', showHidden: true }
];

const updatedVideosData = renameShowHiddenToDeprecated(videosData);

console.log(updatedVideosData);
// Output:
// [
//   { title: 'Video 1', deprecated: true },
//   { title: 'Video 2', deprecated: false },
//   { title: 'Video 3', deprecated: true }
// ]
