function logCurrentPathAndDir() {
  const result = {
    File: __filename,
    Dir: __dirname,
  };
  console.log(result);
  return result;
}

logCurrentPathAndDir();

module.exports = logCurrentPathAndDir;
