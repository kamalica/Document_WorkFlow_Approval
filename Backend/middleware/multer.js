const multer = require("multer");
const path = require("path");
const crypto = require("crypto");

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/documents"); // ✅ this is the actual fix
  },
  filename: function (req, file, cb) {
    const ext = path.extname(file.originalname); // e.g., '.pdf'
    const uniqueName = crypto.randomBytes(16).toString("hex");
    cb(null, uniqueName + ext);
  }
});

const upload = multer({ storage });

module.exports = upload;
