const fs = require("fs");
const path = require("path");
const zlib = require("zlib");
const { pipeline } = require("stream");

function compressFile(sourcePath, destPath) {
  const readStream = fs.createReadStream(sourcePath);
  const gzip = zlib.createGzip();
  const writeStream = fs.createWriteStream(destPath);

  pipeline(readStream, gzip, writeStream, (err) => {
    if (err) {
      console.error("Pipeline failed:", err.message);
      return;
    }
    console.log(`File compressed successfully to ${path.basename(destPath)}`);
  });
}

const dataPath = path.join(__dirname, "data.txt");
const gzPath = path.join(__dirname, "data.txt.gz");
if (!fs.existsSync(dataPath)) {
  fs.writeFileSync(dataPath, "This content will be compressed using a pipeline.");
}

compressFile(dataPath, gzPath);

module.exports = compressFile;
