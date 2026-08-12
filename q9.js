const path = require("path");

function joinTwoPaths(path1, path2) {
  const result = path.join(path1, path2);
  console.log(result);
  return result;
}

joinTwoPaths("/folder1", "folder2/file.txt");

module.exports = joinTwoPaths;
