const express = require("express") 
const app = express();
const uploadAvatar = require("./multer.util");
const path= require("path")
const fs = require("fs/promises")
const fsSync = require("fs")
const { error } = require("console");

const dayjs = require("dayjs")
app.get('/', (req, res) => {
  const name = process.env.NAME || 'World';
  res.send(`Hello ${name}!`);
});

app.post("/avatar", uploadAvatar.single("file")  , async(req,res,next)=>{
  if (!req.file){
    throw new Error("missing file.")
  }
  const uploadDir = path.join(__dirname, "/uploads" )
  // await fs.mkdir(uploadDir, {recursiv: true})

  const fileName = `${new dayjs().format("DDMMYYYY_HHmmss")}_${path.extname(req.file.originalname)}`;
  const filePath = path.join(uploadDir, fileName)
  await fs.writeFile(filePath, req.file.buffer)
  res.status(200).json({
    fileId: fileName
  })
})

app.get("/avatar", async(req,res,next)=>{
  if (!req.query.fileId){
        throw new Error("missing file id in request. Please add fileId.")

  }

  const filePath = path.join(__dirname, "/uploads", req.query.fileId)
  fsSync.access(filePath, fsSync.constants.F_OK, (err)=>{
    if (err){
      throw new Error("File not found.")
    } else {
      res.set("Content-Type", "model/gltf-binary")
      res.sendFile(filePath)
    }
  })
})




const port = parseInt(process.env.PORT) || 3000;
app.listen(port, () => {
  console.log(`listening on port ${port}`);
});