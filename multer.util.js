const multer = require("multer")

const storage = multer.memoryStorage();

const path = require("path")
const uploadAvatar = multer({
  storage: storage,
})

module.exports = uploadAvatar