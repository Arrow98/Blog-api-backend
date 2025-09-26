const mongoose = require("mongoose");
const Post = require("./model/Post");
require("dotenv").config();

// ✅ Sample data
const data = [
  {
    image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e",
    category: "Architecture",
    title: "Building Scalable Applications with Modern Architecture",
    description:
      "Learn how to design and build applications that can handle millions of users with the right architectural patterns.",
    author: "Mike Johnson",
    date: "1/12/2024",
    readTime: "12 min read",
  },
  {
    image: "https://images.unsplash.com/photo-1581090700227-4c4f6b1a3c7a",
    category: "Development",
    title: "The Art of Code Review: Best Practices for Teams",
    description:
      "Discover effective strategies for conducting code reviews that improve code quality and team collaboration.",
    author: "Emily Rodriguez",
    date: "1/10/2024",
    readTime: "6 min read",
  },
  {
    image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d",
    category: "AI & Machine Learning",
    title: "Harnessing AI to Drive Business Innovation",
    description:
      "Explore how artificial intelligence is reshaping industries and unlocking new opportunities for businesses worldwide.",
    author: "Samuel Lee",
    date: "2/01/2024",
    readTime: "8 min read",
  },
  {
    image: "https://images.unsplash.com/photo-1605902711622-cfb43c44367f",
    category: "Cybersecurity",
    title: "Staying Ahead of Modern Cyber Threats",
    description:
      "A practical guide to protecting your applications and infrastructure from evolving cyber threats.",
    author: "Olivia Brown",
    date: "2/05/2024",
    readTime: "10 min read",
  },
  {
    image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d",
    category: "Cloud Computing",
    title: "Optimizing Costs in Cloud Environments",
    description:
      "Learn strategies to manage cloud infrastructure effectively while minimizing costs and maximizing performance.",
    author: "David Chen",
    date: "2/08/2024",
    readTime: "7 min read",
  },
  {
    image: "https://images.unsplash.com/photo-1506084868230-bb9d95c24759",
    category: "Cloud Computing",
    title: "Design Thinking: Putting Users First",
    description:
      "Understand how design thinking can transform the way teams build user-friendly digital products.",
    author: "Sophia Martinez",
    date: "2/10/2024",
    readTime: "5 min read",
  },
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log("✅ Connected to MongoDB");

    await Post.deleteMany(); // Clear old posts
    await Post.insertMany(data); // Insert new posts

    console.log("✅ Data seeded successfully!");
    process.exit(0);
  } catch (err) {
    console.error("❌ Seeding failed:", err.message);
    process.exit(1);
  }
};

seedDB();
