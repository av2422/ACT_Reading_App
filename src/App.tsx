import { useState } from "react";
import { questions } from "./data/questions";
import QuestionCard from "./components/QuestionCard";
import ProgressBar from "./components/ProgressBar";

export default function App() {
  const [index, setIndex] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [finished, setFinished] = useState(false);

  const handleAnswered = (wasCorrect: boolean) => {
    if (wasCorrect) setCorrectCount((c) => c + 1);
  };

  const handleNext = () => {
    if (index + 1 < questions.length) {
      setIndex((i) => i + 1);
    } else {
      setFinished(true);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <h1 className="text-2xl font-bold text-center mb-6 text-gray-900">
        Reading Practice
      </h1>

      {!finished ? (
        <>
          <ProgressBar current={index + 1} total={questions.length} correct={correctCount} />
          <QuestionCard
            key={questions[index].id}
            question={questions[index]}
            onAnswered={handleAnswered}
            onNext={handleNext}
          />
        </>
      ) : (
        <div className="max-w-xl mx-auto text-center bg-white rounded-xl shadow p-6">
          <p className="text-xl font-semibold mb-2">Session complete</p>
          <p className="text-gray-600">
            You got {correctCount} out of {questions.length} correct.
          </p>
        </div>
      )}
    </div>
  );
}
