const path = require("path");

function resolvePath(relativePath) {
  const result = path.resolve(relativePath);
  console.log(result);
  return result;
}

resolvePath("./index.js");

module.exports = resolvePath;
