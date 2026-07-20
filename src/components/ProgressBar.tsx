interface ProgressBarProps {
  current: number;
  total: number;
  correct: number;
}

export default function ProgressBar({ current, total, correct }: ProgressBarProps) {
  return (
    <div className="max-w-xl mx-auto mb-4 flex items-center justify-between text-sm text-gray-600">
      <span>Question {current} of {total}</span>
      <span>{correct} correct</span>
    </div>
  );
}
