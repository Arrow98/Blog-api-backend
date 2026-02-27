const mongoose = require("mongoose");

const PostSchema = new mongoose.Schema({
  image: String,
  category: String,
  title: String,
  description: String,
  content: String,
  author: String,
  date: String,
  readTime: String,
  comments: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Comment",
    },
  ],
});

module.exports = mongoose.model("Post", PostSchema);
