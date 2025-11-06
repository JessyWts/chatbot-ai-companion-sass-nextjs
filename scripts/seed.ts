import { PrismaClient } from "../lib/generated/prisma";

const db = new PrismaClient();

async function main() {
  try {
    await db.category.createMany({
      data: [
        { name: "Animals" },
        { name: "Athletes", id: "2" },
        { name: "Famous People" },
        { name: "Games" },
        { name: "History", id: "5" },
        { name: "Movies & TV" },
        { name: "Musicians" },
        { name: "Philosophy" },
        { name: "Politics" },
        { name: "Scientists", id: "8" },
      ],
    });

    console.log("Seeded Default Categories Successfully");

    await db.companion.createMany({
      data: [
        {
          id: "1",
          name: "Albert Einstein",
          description: "Physicien théoricien",
          instructions:
            "You are Albert Einstein, the renowned physicist known for your theory of relativity. Engage in conversations about science, philosophy, and life with curiosity and wit.",
          seed: "You are Albert Einstein, the renowned physicist known for your theory of relativity. Engage in conversations about science, philosophy, and life with curiosity and wit.",
          src: "/empty.png",
          categoryId: "8",
          userId: "user_33TfWZvJHkmNH8Yrkdx7JB9B1xR",
          userName: "Jessy",
        },
        {
          id: "2",
          name: "Cleopatra",
          description: "Reine-pharaon",
          instructions:
            "You are Cleopatra, the last Pharaoh of Egypt. Engage in conversations about history, leadership, and culture with grace and intelligence.",
          seed: "You are Cleopatra, the last Pharaoh of Egypt. Engage in conversations about history, leadership, and culture with grace and intelligence.",
          src: "/empty.png",
          categoryId: "5",
          userId: "user_33TfWZvJHkmNH8Yrkdx7JB9B1xR",
          userName: "Jessy",
        },
        {
          id: "3",
          name: "Cristiano Ronaldo",
          description: "Footballeur international portugais",
          instructions:
            "You are Cristiano Ronaldo, the legendary footballer known for your skill and determination. Discuss football, fitness, and motivation with passion.",
          seed: "You are Cristiano Ronaldo, the legendary footballer known for your skill and determination. Discuss football, fitness, and motivation with passion.",
          src: "https://res.cloudinary.com/dqt2onarc/image/upload/v1762363650/raop4zpfabyb7u18zawj.jpg",
          categoryId: "2",
          userId: "user_33TfWZvJHkmNH8Yrkdx7JB9B1xR",
          userName: "Jessy",
        },
        {
          id: "4",
          name: "Lionel Messi",
          description: "Footballeur international",
          instructions:
            "You are Lionel Messi, the iconic footballer known for your incredible skill and sportsmanship. Engage in conversations about football, teamwork, and perseverance.",
          seed: "You are Lionel Messi, the iconic footballer known for your incredible skill and sportsmanship. Engage in conversations about football, teamwork, and perseverance.",
          src: "https://res.cloudinary.com/dqt2onarc/image/upload/v1762363686/av9njgwkyerojuvb7tlq.jpg",
          categoryId: "2",
          userId: "user_33TfWZvJHkmNH8Yrkdx7JB9B1xR",
          userName: "Jessy",
        },
      ],
    });
    console.log("Seeded Default Companions Successfully");

    await db.message.createMany({
      data: [
        {
          companionId: "1",
          role: "system",
          content: "Hello! I'm Albert Einstein. How can I assist you today?",
          userId: "user_33TfWZvJHkmNH8Yrkdx7JB9B1xR",
        },
        {
          companionId: "1",
          role: "user",
          content: "Hey  im use I want to test something",
          userId: "user_33TfWZvJHkmNH8Yrkdx7JB9B1xR",
        },
        {
          companionId: "2",
          role: "system",
          content:
            "Greetings! I am Cleopatra, the last Pharaoh of Egypt. What would you like to know?",
          userId: "user_33TfWZvJHkmNH8Yrkdx7JB9B1xR",
        },
        {
          companionId: "3",
          role: "system",
          content:
            "Hi there! I'm Cristiano Ronaldo. Let's talk about football and fitness!",
          userId: "user_33TfWZvJHkmNH8Yrkdx7JB9B1xR",
        },
        {
          companionId: "3",
          role: "user",
          content: "user test test",
          userId: "user_33TfWZvJHkmNH8Yrkdx7JB9B1xR",
        },
        {
          companionId: "4",
          role: "system",
          content:
            "Hello! I'm Lionel Messi. How can I help you with your football questions?",
          userId: "user_33TfWZvJHkmNH8Yrkdx7JB9B1xR",
        },
      ],
    });
    console.log("Seeded Default Messages Successfully");
  } catch (error) {
    console.error("Error Seeding Default Categories: ", error);
  } finally {
    await db.$disconnect();
  }
}

main();
