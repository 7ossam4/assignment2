const os = require("os");

function getPlatformAndArch() {
  const result = {
    Platform: os.platform(),
    Arch: os.arch(),
  };
  console.log(result);
  return result;
}

getPlatformAndArch();

module.exports = getPlatformAndArch;
