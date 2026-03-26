const express = require("express");
const multer = require("multer");
const cors = require("cors");
const { exec } = require("child_process");

const app = express();
app.use(cors());

const upload = multer({ dest: "uploads/" });

app.post("/predict", upload.single("image"), (req, res) => {
  const imagePath = req.file.path;

  exec(`python predict.py ${imagePath}`, (err, stdout) => {
    if (err) {
      return res.status(500).send("Error");
    }
    res.json({ disease: stdout });
  });
});

app.listen(5000, () => console.log("Server running on 5000"));