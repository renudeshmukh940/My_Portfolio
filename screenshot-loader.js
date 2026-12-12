const sharp = require('sharp');

// Send only the site viewport to Next's static image loader, even for full-size previews.
module.exports = function screenshotLoader(source) {
  const done = this.async();
  const name = require('path').basename(this.resourcePath);
  const top = name === 'osms.png' ? 81 : 90;
  const width = name === 'mpbse.png' ? 1884 : 1900;
  sharp(source)
    .extract({ left: 0, top, width, height: 865 })
    .png()
    .toBuffer()
    .then(buffer => done(null, buffer), done);
};

module.exports.raw = true;
