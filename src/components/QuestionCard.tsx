import { useState } from "react";
import { getFeedback } from "../lib/getFeedback";
import type { Question } from "../data/questions";

interface QuestionCardProps {
  question: Question;
  onAnswered?: (wasCorrect: boolean) => void;
  onNext?: () => void;
}

export default function QuestionCard({ question, onAnswered, onNext }: QuestionCardProps) {
  const [selected, setSelected] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (selected === null) return;
    setLoading(true);

    const result = await getFeedback({
      passage: question.passage,
      question: question.question,
      choices: question.choices,
      correctIndex: question.correctIndex,
      studentAnswerIndex: selected,
    });

    setFeedback(result);
    setLoading(false);
    onAnswered?.(selected === question.correctIndex);
  };

  const handleNext = () => {
    onNext?.();
  };

  return (
    <div className="max-w-xl mx-auto bg-white rounded-xl shadow p-6 space-y-4">
      <p className="text-gray-700 leading-relaxed">{question.passage}</p>
      <p className="font-semibold text-gray-900">{question.question}</p>

      <div className="space-y-2">
        {question.choices.map((choice, i) => {
          const isSelected = selected === i;
          const isCorrect = feedback && i === question.correctIndex;
          const isWrongSelected = feedback && isSelected && i !== question.correctIndex;

          return (
            <button
              key={i}
              disabled={!!feedback}
              onClick={() => setSelected(i)}
              className={`w-full text-left px-4 py-2 rounded-lg border transition
                ${isSelected && !feedback ? "border-blue-500 bg-blue-50" : "border-gray-200"}
                ${isCorrect ? "border-green-500 bg-green-50" : ""}
                ${isWrongSelected ? "border-red-500 bg-red-50" : ""}
              `}
            >
              {choice}
            </button>
          );
        })}
      </div>

      {!feedback && (
        <button
          onClick={handleSubmit}
          disabled={selected === null || loading}
          className="px-4 py-2 rounded-lg bg-blue-600 text-white font-medium disabled:opacity-40"
        >
          {loading ? "Checking..." : "Submit Answer"}
        </button>
      )}

      {feedback && (
        <div className="space-y-3">
          <p className="text-sm text-gray-700 bg-gray-50 p-3 rounded-lg">{feedback}</p>
          <button
            onClick={handleNext}
            className="px-4 py-2 rounded-lg bg-gray-900 text-white font-medium"
          >
            Next Question
          </button>
        </div>
      )}
    </div>
  );
}
