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
    content: "<p>In today's fast-paced digital world, building applications that can scale to meet the demands of millions of users is essential. Scalability isn't just about handling more traffic; it's about maintaining performance, reliability, and cost-efficiency as your user base grows.</p><p>We will explore key architectural patterns such as microservices, event-driven architecture, and serverless computing. Understanding these patterns is the first step toward building robust, future-proof applications.</p>",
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
    content: "<p>Code reviews are a critical part of the software development lifecycle. They not only help catch bugs early but also facilitate knowledge sharing and maintain coding standards across the team.</p><p>Effective code reviews require a balance of technical scrutiny and constructive feedback. In this article, we cover best practices such as keeping reviews small, being respectful in comments, and focusing on the reasoning behind code changes.</p>",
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
    content: "<p>Artificial Intelligence (AI) and Machine Learning (ML) are no longer just buzzwords; they are transformative technologies driving business innovation across all sectors.</p><p>From predictive analytics in finance to personalized recommendations in e-commerce, AI is enabling businesses to make data-driven decisions faster and more accurately. This post delves into practical ways companies are integrating AI to gain a competitive edge.</p>",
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
    content: "<p>The cybersecurity landscape is constantly evolving, with new threats emerging at an unprecedented rate. Protecting your applications and infrastructure requires a proactive and multi-layered approach.</p><p>In this guide, we discuss practical steps for enhancing your security posture, including implementing zero-trust architecture, conducting regular vulnerability assessments, and educating your team on social engineering tactics.</p>",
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
    content: "<p>Cloud computing offers unparalleled flexibility, but without careful management, cloud costs can quickly spiral out of control. Optimizing your cloud environment is essential for maximizing ROI.</p><p>We will cover strategies such as right-sizing instances, utilizing spot instances for non-critical workloads, and implementing automated scaling policies to ensure you only pay for what you need.</p>",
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
    content: "<p>Design thinking is a human-centered approach to innovation that integrates the needs of people, the possibilities of technology, and the requirements for business success.</p><p>By fundamentally prioritizing empathy for the user, teams can uncover hidden needs and develop solutions that truly resonate. This article explores the five phases of design thinking: Empathize, Define, Ideate, Prototype, and Test.</p>",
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
