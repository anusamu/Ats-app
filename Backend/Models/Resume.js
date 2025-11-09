// models/Resume.js
const mongoose = require('mongoose');

const ResumeSchema = new mongoose.Schema({
  filename: String,
  originalName: String,
  mimeType: String,
  size: Number,
  uploadDate: { type: Date, default: Date.now },
  filePath: String, // server path or S3 URL
  text: String,     // extracted full text
  keywordsMatched: [{ keyword: String, count: Number }], // optional cached results
  summary: String,   // optional short summary / first 300 chars
});

module.exports = mongoose.model('Resume', ResumeSchema);
