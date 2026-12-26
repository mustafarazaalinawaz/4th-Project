const mongoose = require("mongoose");

const postSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    category: { type: String, required: true },
    fileName: { type: String, required: true },
    filePath: { type: String, required: true },
    fileType: { type: String, required: true },
    author: { type: String, default: "Guest Author" },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Post", postSchema);
