const path = require("path");

function getFileName(filePath) {
  const fileName = path.basename(filePath);
  console.log(fileName);
  return fileName;
}

getFileName("/user/files/report.pdf");

module.exports = getFileName;
