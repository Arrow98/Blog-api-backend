const mongoose = require("mongoose");

const PostSchema = new mongoose.Schema({
  image: String,
  category: String,
  title: String,
  description: String,
  author: String,
  date: String,
  readTime: String,
});

module.exports = mongoose.model("Post", PostSchema);
