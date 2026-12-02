# QuizCheck

**A research tool for studying whether AI-generated practice questions are accurate and useful to students.**

Research topic: *Accuracy and Usefulness of AI-Generated Practice Questions from Lecture Notes*

---

## What this project is about

Students often study by answering practice questions, but writing good ones takes instructors a lot of time. AI tools can now produce practice questions from lecture notes in seconds. The open question is whether those questions can be trusted and whether students actually find them helpful.

QuizCheck is the tool we built to answer that question. It turns lecture notes into multiple-choice quizzes using AI, then collects the evidence needed to judge those questions from two sides:

- **Accuracy**: are the questions factually correct, with the right answer marked? This is judged by two expert reviewers.
- **Usefulness**: are the questions clear, at a sensible difficulty, and helpful for studying? This is judged by students who take the quiz.

## Research questions

1. How accurate are AI-generated practice questions when they are based on real lecture notes?
2. How do students rate them for clarity, difficulty, usefulness, and perceived accuracy?
3. Do student ratings agree with what the experts find?

## How it works

1. **Upload notes.** The researcher uploads lecture notes (PDF, Word, PowerPoint, and other common formats) or pastes the text.
2. **AI writes the questions.** The AI generates multiple-choice questions, each with an answer, an explanation, and the passage from the notes it was based on.
3. **Researcher review.** The researcher checks the questions and can remove bad ones. Removed questions are never deleted. They are kept with a written reason, so nothing is hidden from the final analysis.
4. **Publish the quiz.** The researcher publishes the quiz and shares a link or a QR code that can be shown on the classroom projector.
5. **Students take the quiz on their phones.** No login is needed and responses are anonymous. Students consent first, answer each question, see whether they were right, and then rate the question on clarity, difficulty, usefulness, and how accurate it seems. They can also flag a question as containing an error. A short survey at the end asks about their overall experience.
6. **Experts score every question.** Two reviewers independently rate each generated question, including the ones the researcher removed. This keeps the researcher's filtering from making the AI look better than it is.
7. **Results.** A dashboard summarizes everything, and all data can be exported to CSV for further analysis in SPSS, R, or Excel.

## What the results show

The results dashboard reports:

- **Accuracy rate**: the share of questions that both experts judge to be correct, plus a more lenient rate where either expert's approval counts.
- **Reviewer agreement**: how often the two experts agree with each other (percent agreement and Cohen's kappa).
- **Student feedback**: how students rated the questions, and what share answered correctly.
- **Final survey**: whether students would use this kind of quiz, whether it would help them for exams, and how it compares to instructor-written questions.
- **Students vs. experts**: whether the questions students rate poorly are the same ones experts find inaccurate.

## Design choices that protect the research

- **Fair evaluation.** Experts score all generated questions, not just the ones that survived the researcher's review.
- **Independent reviewers.** Each expert only sees their own scores, so the two reviews do not influence each other.
- **Honest student answers.** A student's first answer is final, and the correct answer is not sent to their phone until they submit.
- **Traceability.** Every question links back to the passage in the lecture notes it came from. If that passage cannot be found word for word in the notes, the question gets a warning flag.
- **Privacy.** Students are anonymous and give consent before starting. The AI key is kept on the server and never reaches the browser.
- **No lost work.** Every answer and rating is saved immediately, and a student who returns on the same device picks up where they left off.

## Current status

The full workflow is built and working: question generation, researcher review, publishing, the student quiz and survey, expert review, the results dashboard, and CSV export.

## Technical documentation

Setup instructions, environment variables, and the full technical details are in the project's developer README.
