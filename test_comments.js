const mongoose = require("mongoose");
const dotenv = require("dotenv");
dotenv.config();

const Post = require("./model/Post");
const Comment = require("./model/Comment");
const User = require("./model/User");

const DB_URI = process.env.DB_URI || "mongodb://localhost:27017/blog";

mongoose.connect(DB_URI).then(async () => {
  console.log("Connected to DB");

  try {
    // 1. Create a dummy user
    const user = await User.create({
      first_name: "Test",
      last_name: "User",
      email: "testuser_" + Date.now() + "@example.com",
      password: "TestPassword123!",
      passwordConfirm: "TestPassword123!"
    });
    console.log("Created user:", user._id);

    // 2. Create a dummy post
    const post = await Post.create({
      title: "Test Post",
      description: "Testing comments",
    });
    console.log("Created post:", post._id);

    // 3. Create a top-level comment
    const comment1 = await Comment.create({
      user: user,
      post: post._id,
      description: "First comment"
    });
    console.log("Created comment1:", comment1._id);

    // Manually add comment to post to mimic controller
    await Post.findByIdAndUpdate(post._id, { $addToSet: { comments: comment1._id } });

    // 4. Create a reply
    const comment2 = await Comment.create({
      user: user,
      post: post._id,
      description: "Reply to first comment",
      parentComment: comment1._id
    });
    console.log("Created reply comment2:", comment2._id);
    
    // Manually add reply to parent comment to mimic controller
    await Comment.findByIdAndUpdate(comment1._id, { $addToSet: { replies: comment2._id } });

    // 5. Verify the post's comments array
    const updatedPost = await Post.findById(post._id);
    console.log("Post comments:", updatedPost.comments);

    // 6. Verify the parent comment's replies array
    const updatedComment1 = await Comment.findById(comment1._id);
    console.log("Comment 1 replies:", updatedComment1.replies);

    // Cleanup
    await User.findByIdAndDelete(user._id);
    await Post.findByIdAndDelete(post._id);
    await Comment.deleteMany({ post: post._id });
    console.log("Cleaned up test data.");

  } catch (error) {
    console.error("Test failed:", error);
  } finally {
    mongoose.connection.close();
  }
});
