const express = require("express");
const cors = require("cors");
const multer = require("multer");
const { PythonShell } = require("python-shell");

const app = express();

app.use(cors());

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },

  filename: (req, file, cb) => {
    cb(null, Date.now() + file.originalname);
  },
});

const upload = multer({ storage });

app.post("/upload", upload.single("file"), async (req, res) => {

  const filePath = req.file.path;

  PythonShell.run(
    "../ai-model/detect.py",
    {
      args: [filePath],
    },
    function (err, result) {

      if (err) throw err;

      res.send(result);
    }
  );
});

app.listen(5000, () => {
  console.log("Server Started");
});