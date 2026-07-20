export interface Question {
  id: string;
  passage: string;
  question: string;
  choices: string[];
  correctIndex: number;
}

// Starter question bank. Replace/expand this with your real content,
// or move it into Supabase once Step 2 (database) is set up —
// at that point you'd fetch these from a `questions` table instead
// of importing a static file.

export const questions: Question[] = [
  {
    id: "q1",
    passage:
      "The lighthouse keeper had lived alone on the rocky island for eleven years. Each morning, she climbed the spiral stairs before dawn, not because the light needed tending — it ran on electricity now — but because the walk had become the only ritual that made the day feel like it belonged to her.",
    question: "What can be inferred about why the keeper climbs the stairs?",
    choices: [
      "The light requires manual operation every morning.",
      "The climb has become a personal habit unrelated to necessity.",
      "She is checking for storm damage to the light.",
      "She is required to log the climb for her employer.",
    ],
    correctIndex: 1,
  },
  {
    id: "q2",
    passage:
      "Despite decades of research, scientists still debate why some songbirds migrate thousands of miles while closely related species remain in the same region year-round. One theory suggests migration evolved gradually, as birds that wandered slightly farther each generation gained access to richer, less competitive feeding grounds.",
    question: "According to the passage, what does the theory propose about migration's origin?",
    choices: [
      "Migration began suddenly in response to a single climate event.",
      "Migration is unrelated to food availability.",
      "Migration developed gradually through incremental range expansion.",
      "All songbird species migrate the same distance.",
    ],
    correctIndex: 2,
  },
  {
    id: "q3",
    passage:
      "The committee's report was, in the words of one reviewer, 'thorough to the point of exhaustion' — nearly four hundred pages covering every conceivable angle of the proposal, yet somehow avoiding a clear recommendation.",
    question: "The reviewer's comment is best described as:",
    choices: [
      "An enthusiastic endorsement of the report's length.",
      "A criticism disguised as praise.",
      "A neutral factual observation.",
      "A request for a longer report.",
    ],
    correctIndex: 1,
  },
];
