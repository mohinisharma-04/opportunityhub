const express = require("express");
const multer = require("multer");
const { PDFParse } = require("pdf-parse");
const protect = require("../middleware/authMiddleware");
const User = require("../models/User");

const router = express.Router();

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 2 * 1024 * 1024 },
}).single("resume");

router.get("/", protect, (req, res) => {
  res.json({ fileName: req.user.resumeName || "" });
});

router.delete("/", protect, async (req, res) => {
  try {
    await User.findByIdAndUpdate(req.user._id, {
      $unset: { resumeName: 1, resumeText: 1 },
    });
    res.json({ message: "Resume deleted" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});

router.post("/", protect, (req, res) => {
  upload(req, res, async (uploadError) => {
    if (uploadError)
      return res.status(400).json({ message: uploadError.message });

    const file = req.file;
    if (!file || file.buffer.subarray(0, 5).toString() !== "%PDF-") {
      return res.status(400).json({ message: "Please upload a PDF file" });
    }

    let parser;
    try {
      parser = new PDFParse({ data: file.buffer });
      const { text } = await parser.getText();
      const resumeText = text.replace(/-- \d+ of \d+ --/g, "").trim();
      if (!resumeText) {
        return res
          .status(400)
          .json({ message: "No text found. Scanned PDFs are not supported" });
      }
      await User.findByIdAndUpdate(req.user._id, {
        resumeName: file.originalname,
        resumeText,
      });
      res.json({ fileName: file.originalname, characters: resumeText.length });
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "Could not read this PDF" });
    } finally {
      await parser?.destroy();
    }
  });
});

module.exports = router;
