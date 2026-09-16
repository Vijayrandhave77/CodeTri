import mongoose from "mongoose";
import "dotenv/config";

// Simplified schema definition for the standalone script
const caseStudySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, unique: true, required: true },
    industry: { type: String, required: true },
    shortDescription: { type: String, required: true },
    featured_image: { type: String, required: true },
    projectOverview: { type: String },
    challenge: { type: String },
    solution: { type: String },
    results: { type: [{ stat: String, label: String }], default: [] },
    technologyStack: { type: [String], default: [] },
    liveUrl: { type: String },
    deletedAt: { type: Date, default: null },
  },
  { timestamps: true }
);

const CaseStudy = mongoose.models.CaseStudy || mongoose.model("CaseStudy", caseStudySchema);

const realPortfolioCaseStudies = [
  {
    name: "Royal Gents Salon",
    slug: "royal-gents-salon-" + Date.now(),
    industry: "Beauty & Grooming",
    shortDescription: "A premium men's salon website designed to showcase grooming services, pricing, barbers, and customer experience with an elegant, modern interface and appointment booking functionality.",
    featured_image: "https://res.cloudinary.com/div4y1qig/image/upload/v1789149354/portfolio/cajgix4mhhm68pxwuqn1.png",
    projectOverview: "Royal Gents Salon needed a digital presence that matched the premium quality of their in-store services. The goal was to build an elegant website to showcase their offerings, introduce their master barbers, and provide an easy way for clients to book appointments online.",
    challenge: "The salon had no online booking system, resulting in long waiting times for walk-ins and a chaotic appointment schedule managed manually via phone calls.",
    solution: "We designed a modern, responsive website with a focus on high-quality visuals. We integrated a streamlined appointment booking system that syncs directly with the salon's calendar, reducing no-shows and improving the overall customer experience.",
    results: [
      { stat: "40%", label: "Increase in Online Bookings" },
      { stat: "2x", label: "Reduction in Wait Times" },
      { stat: "100%", label: "Customer Satisfaction" }
    ],
    technologyStack: ["Next.js", "Tailwind CSS", "Node.js", "MongoDB"],
    liveUrl: "https://royal-gents.kodetri.com/",
  },
  {
    name: "Growth Sphere",
    slug: "growth-sphere-" + Date.now() + 1,
    industry: "Digital Marketing",
    shortDescription: "A modern digital platform designed to help businesses grow their online presence, reach more customers, and improve their digital performance.",
    featured_image: "https://res.cloudinary.com/div4y1qig/image/upload/v1789065545/portfolio/n4moi7mmoump5u7bldzq.png",
    projectOverview: "Growth Sphere is a digital platform aimed at helping small and medium enterprises (SMEs) improve their online presence. The client wanted a fast, SEO-optimized platform to offer marketing services and track digital performance.",
    challenge: "SMEs often struggle to understand complex digital marketing metrics. The client needed a platform that simplified data and presented clear, actionable insights for business growth.",
    solution: "We built a scalable web platform using Next.js for maximum SEO performance. We integrated custom analytics dashboards that digest complex marketing data into easy-to-understand visual reports.",
    results: [
      { stat: "300+", label: "Businesses Onboarded" },
      { stat: "50%", label: "Faster Load Times" }
    ],
    technologyStack: ["Next.js", "React", "Tailwind CSS", "REST APIs"],
    liveUrl: "https://growth-sphere.kodetri.com/",
  },
  {
    name: "Cafe and Restaurant",
    slug: "cafe-and-restaurant-" + Date.now() + 2,
    industry: "Food & Beverage",
    shortDescription: "A modern, high-performance restaurant e-commerce platform built with Next.js. Featuring real-time order tracking, secure email OTP authentication, and seamless online payments.",
    featured_image: "https://res.cloudinary.com/div4y1qig/image/upload/v1785043057/portfolio/kbr0goxhbbn7nx4z7hd5.png",
    projectOverview: "The client wanted a dedicated online ordering platform to bypass third-party food delivery apps that charge high commissions. They needed a secure, fast, and user-friendly web application for their customers.",
    challenge: "Ensuring real-time order tracking and secure authentication without frustrating the user with complex sign-up forms. The system also needed to handle peak hour traffic reliably.",
    solution: "We implemented a Next.js frontend with secure email OTP authentication for frictionless login. We also built a real-time order tracking system so customers know exactly when their food will be ready.",
    results: [
      { stat: "35%", label: "Increase in Direct Orders" },
      { stat: "0%", label: "Third-party Commission Fees" }
    ],
    technologyStack: ["Next.js", "Node.js", "OTP Auth", "MongoDB", "Stripe"],
    liveUrl: "https://udipi.kodetri.com/",
  }
];

async function seedDatabase() {
  try {
    const dbUri = `mongodb://${process.env.DB_USERNAME}:${process.env.DB_PASS}@ac-dwrpxci-shard-00-00.o4cvr9a.mongodb.net:27017,ac-dwrpxci-shard-00-01.o4cvr9a.mongodb.net:27017,ac-dwrpxci-shard-00-02.o4cvr9a.mongodb.net:27017/${process.env.DB_NAME}?ssl=true&replicaSet=atlas-jhv7w4-shard-0&authSource=admin&retryWrites=true&w=majority&appName=Kodetritechnologies`;
    
    console.log("Connecting to MongoDB...");
    await mongoose.connect(dbUri);
    console.log("Connected successfully.");

    // Optional: Clear existing case studies
    console.log("Clearing existing Case Studies...");
    await CaseStudy.deleteMany({});
    console.log("Existing Case Studies cleared.");

    console.log("Inserting real portfolio Case Studies...");
    const inserted = await CaseStudy.insertMany(realPortfolioCaseStudies);
    
    console.log(`Successfully added ${inserted.length} real case studies to the database!`);
    console.log("You can view them on the frontend at /case-studies");

  } catch (error) {
    console.error("Error seeding database:", error);
  } finally {
    await mongoose.connection.close();
    console.log("Database connection closed.");
    process.exit(0);
  }
}

seedDatabase();
