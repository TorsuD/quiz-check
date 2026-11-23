/**
 * Deletes ALL lectures (and everything that hangs off them: questions, quizzes, participants,
 * responses, surveys, expert reviews), then seeds undergraduate computer science course
 * lectures and research topics as source material for quiz generation.
 *
 *   npm run seed:courses
 */
import mongoose from "mongoose";
import { connectDB } from "../lib/db";
import { ExpertReview, Lecture, Participant, Question, QuestionResponse, Quiz, SurveyResponse } from "../lib/models";
import { LECTURES } from "./course-data";

for (const file of [".env.local", ".env"]) {
  try {
    process.loadEnvFile(file);
  } catch {
    // file not present
  }
}

async function main() {
  await connectDB();

  const removed = await Promise.all([
    Participant.deleteMany({}),
    QuestionResponse.deleteMany({}),
    SurveyResponse.deleteMany({}),
    ExpertReview.deleteMany({}),
    Quiz.deleteMany({}),
    Question.deleteMany({}),
    Lecture.deleteMany({}),
  ]);
  console.log(`Removed ${removed[6].deletedCount} lectures and ${removed[5].deletedCount} questions (plus quizzes, responses and reviews).`);

  const docs = await Lecture.insertMany(LECTURES.map((l) => ({ title: l.title, sourceType: "text", fileName: null, text: l.text })));
  for (const d of docs) console.log(`  + ${d.title}`);
  console.log(`Seeded ${docs.length} lectures. Generate quizzes from them in the admin dashboard.`);
}

main()
  .catch((err) => {
    console.error(err);
    process.exitCode = 1;
  })
  .finally(() => mongoose.disconnect());
