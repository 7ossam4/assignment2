const fs = require("fs");
const path = require("path");

function copyFileWithStreams(sourcePath, destPath) {
  const readStream = fs.createReadStream(sourcePath);
  const writeStream = fs.createWriteStream(destPath);

  readStream.pipe(writeStream);

  writeStream.on("finish", () => {
    console.log("File copied using streams");
  });

  readStream.on("error", (err) => {
    console.error("Error reading source file:", err.message);
  });

  writeStream.on("error", (err) => {
    console.error("Error writing destination file:", err.message);
  });
}

const sourcePath = path.join(__dirname, "source.txt");
const destPath = path.join(__dirname, "dest.txt");
if (!fs.existsSync(sourcePath)) {
  fs.writeFileSync(sourcePath, "This content will be copied using streams.");
}

copyFileWithStreams(sourcePath, destPath);

module.exports = copyFileWithStreams;
