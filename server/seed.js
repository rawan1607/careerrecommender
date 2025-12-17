const mongoose = require('mongoose');
const Career = require('./models/Career');
const Question = require('./models/Question');
require('dotenv').config();

mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.error(err));

async function seed() {
  try {
    // Clear old data
    await Career.deleteMany({});
    await Question.deleteMany({});

    // -------- CAREERS --------
    const careers = [
      {
        key: "tech",
        title: "Web Developer",
        salary: "$50k-$80k",
        desc: "Build and maintain websites and web apps.",
        roadmap: ["HTML/CSS/JS", "React", "Projects"]
      },
      {
        key: "creative",
        title: "Graphic Designer",
        salary: "$40k-$70k",
        desc: "Create visual designs.",
        roadmap: ["Photoshop", "Portfolio", "Freelance"]
      },
      {
        key: "data",
        title: "Data Analyst",
        salary: "$55k-$85k",
        desc: "Analyze data for decisions.",
        roadmap: ["Excel", "SQL", "Python"]
      },
      {
        key: "business",
        title: "Business Manager",
        salary: "$60k-$90k",
        desc: "Manage teams and projects.",
        roadmap: ["Management", "Planning", "Leadership"]
      }
    ];

    // -------- QUESTIONS --------
    const questions = [
      {
        text: "What do you enjoy the most?",
        options: [
          { label: "Coding", key: "tech" },
          { label: "Designing", key: "creative" },
          { label: "Analyzing data", key: "data" },
          { label: "Managing people", key: "business" }
        ]
      },
      {
        text: "Which skill do you want to improve?",
        options: [
          { label: "Programming", key: "tech" },
          { label: "Creativity", key: "creative" },
          { label: "Statistics", key: "data" },
          { label: "Leadership", key: "business" }
        ]
      }
    ];

    await Career.insertMany(careers);
    await Question.insertMany(questions);

    console.log("Database seeded successfully!");
    process.exit(0);

  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

seed();
