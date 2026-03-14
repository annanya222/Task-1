const express = require("express");
const multer = require("multer");
const path = require("path");
const cors = require("cors");
const fs = require("fs");

const app = express();
app.use(cors());  // allow all origins

// Serve static files if needed
app.use(express.static("public"));

// Ensure upload folder exists
const uploadFolder = "upload";
if (!fs.existsSync(uploadFolder)) {
    fs.mkdirSync(uploadFolder);
}

// Multer storage configuration
const storage = multer.diskStorage({
    destination: function(req, file, cb){
        cb(null, uploadFolder);
    },
    filename: function(req, file, cb){
        cb(null, Date.now() + path.extname(file.originalname));
    }
});

const upload = multer({storage: storage});

// Upload route
app.post("/upload", upload.single("image"), (req,res)=>{
    if(!req.file){
        return res.status(400).send("No file uploaded");
    }
    res.send("Image Uploaded Successfully");
});

app.listen(3000, ()=>{
    console.log("Server running on port 3000");
});
