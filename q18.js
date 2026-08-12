const fs = require("fs");
const path = require("path");

function readInChunks(filePath) {
  const readStream = fs.createReadStream(filePath, {
    encoding: "utf-8",
    highWaterMark: 16, 
  });

  readStream.on("data", (chunk) => {
    console.log("Chunk:", chunk);
  });

  readStream.on("end", () => {
    console.log("Finished reading file.");
  });

  readStream.on("error", (err) => {
    console.error("Error reading stream:", err.message);
  });
}

// Demo: create big.txt first
const bigPath = path.join(__dirname, "big.txt");
if (!fs.existsSync(bigPath)) {
  fs.writeFileSync(bigPath, "This is some demo content used to test reading a file in chunks using a readable stream.");
}

readInChunks(bigPath);

module.exports = readInChunks;
