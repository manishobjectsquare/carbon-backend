const multer = require("multer");
const fs = require("fs");

const facilitiesStore = multer.diskStorage({
  destination: function (req, file, cb) {
    let dir = "upload/facilitiesImg";
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    cb(null, dir);
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, file.fieldname + "-" + uniqueSuffix);
  },
});

const facilitieUpload = multer({ storage: facilitiesStore });

module.exports = { facilitieUpload };
