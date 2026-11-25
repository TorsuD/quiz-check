/**
 * Empties every collection (lectures, questions, quizzes, participants, responses, surveys, reviews).
 *
 *   npm run clear
 */
import mongoose from "mongoose";
import { connectDB } from "../lib/db";
import { ExpertReview, Lecture, Participant, Question, QuestionResponse, Quiz, SurveyResponse } from "../lib/models";

for (const file of [".env.local", ".env"]) {
  try {
    process.loadEnvFile(file);
  } catch {
    // file not present
  }
}

async function main() {
  await connectDB();
  const models: Record<string, mongoose.Model<any>> = {
    Lecture,
    Question,
    Quiz,
    Participant,
    QuestionResponse,
    SurveyResponse,
    ExpertReview,
  };
  for (const [name, m] of Object.entries(models)) {
    const { deletedCount } = await m.deleteMany({});
    console.log(`${name}: removed ${deletedCount}`);
  }
}

main()
  .catch((err) => {
    console.error(err);
    process.exitCode = 1;
  })
  .finally(() => mongoose.disconnect());
