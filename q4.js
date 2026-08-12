const path = require("path");

function getExtension(filePath) {
  const ext = path.extname(filePath);
  console.log(ext);
  return ext;
}

getExtension("/docs/readme.md");

module.exports = getExtension;
