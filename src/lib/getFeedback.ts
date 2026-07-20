interface FeedbackParams {
  passage: string;
  question: string;
  choices: string[];
  correctIndex: number;
  studentAnswerIndex: number;
}

export async function getFeedback({
  passage,
  question,
  choices,
  correctIndex,
  studentAnswerIndex,
}: FeedbackParams): Promise<string> {
  const endpoint = "/api/feedback";

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ passage, question, choices, correctIndex, studentAnswerIndex }),
    });

    if (!response.ok) throw new Error("Feedback endpoint not available yet");
    const data = await response.json();
    return data.feedback;
  } catch (err) {
    const wasCorrect = studentAnswerIndex === correctIndex;
    return wasCorrect
      ? "Correct! (Placeholder feedback — connect the /api/feedback endpoint to get real AI-generated explanations.)"
      : `Not quite. The correct answer was "${choices[correctIndex]}". (Placeholder feedback — connect the /api/feedback endpoint for a real AI explanation of why.)`;
  }
}