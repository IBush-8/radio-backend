const multer = require("multer");
const path = require("path");

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const folder = req.params.type;

    if (folder === "audio") {
      return cb(null, "uploads/audio");
    }

    if (folder === "image") {
      return cb(null, "uploads/images");
    }

    return cb(new Error("Invalid upload type"));
  },

  filename: (req, file, cb) => {
    const uniqueName =
      Date.now() +
      "-" +
      Math.round(Math.random() * 1e9) +
      path.extname(file.originalname);

    cb(null, uniqueName);
  },
});

const upload = multer({
  storage,
});

module.exports = upload;