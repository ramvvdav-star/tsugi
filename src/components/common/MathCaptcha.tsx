import { useState, useCallback } from "react";
import { RotateCcw } from "lucide-react";

export interface MathProblem {
  question: string;
  answer: number;
}

function generateMathProblem(): MathProblem {
  const ops = ["+", "-", "*"];
  const op = ops[Math.floor(Math.random() * ops.length)];
  let a: number;
  let b: number;
  if (op === "*") {
    a = Math.floor(Math.random() * 9) + 2;
    b = Math.floor(Math.random() * 9) + 2;
    return { question: `${a} × ${b}`, answer: a * b };
  }
  if (op === "-") {
    a = Math.floor(Math.random() * 15) + 10;
    b = Math.floor(Math.random() * 9) + 1;
    return { question: `${a} - ${b}`, answer: a - b };
  }
  a = Math.floor(Math.random() * 15) + 2;
  b = Math.floor(Math.random() * 15) + 2;
  return { question: `${a} + ${b}`, answer: a + b };
}

export function useMathCaptcha() {
  const [problem, setProblem] = useState<MathProblem>(() => generateMathProblem());
  const [userAnswer, setUserAnswer] = useState("");
  const [error, setError] = useState("");

  const refreshProblem = useCallback(() => {
    setProblem(generateMathProblem());
    setUserAnswer("");
    setError("");
  }, []);

  const validateCaptcha = () => {
    if (!userAnswer || userAnswer.toString().trim() === "") {
      setError("Please answer the math question");
      return false;
    }
    const parsed = parseInt(userAnswer.toString().trim(), 10);
    if (isNaN(parsed) || parsed !== problem.answer) {
      setError(`Incorrect answer. Please solve: ${problem.question} = ?`);
      return false;
    }
    setError("");
    return true;
  };

  return {
    problem,
    userAnswer,
    setUserAnswer,
    error,
    setError,
    refreshProblem,
    validateCaptcha,
  };
}

interface MathCaptchaProps {
  problem: MathProblem;
  value: string;
  onChange: (val: string) => void;
  error?: string;
  onRefresh?: () => void;
  className?: string;
  labelClassName?: string;
  inputClassName?: string;
  headerClassName?: string;
}

export default function MathCaptcha({
  problem,
  value,
  onChange,
  error,
  onRefresh,
  className = "",
  labelClassName = "",
  inputClassName = "",
  headerClassName = "",
}: MathCaptchaProps) {
  return (
    <div className={`space-y-1.5 ${className}`}>
      <div className={`flex items-center justify-between ${headerClassName}`}>
        <label
          className={`block text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-[#4B5563] dark:text-gray-300 ${labelClassName}`}
        >
          Solve: <span className="font-bold text-[#111827] dark:text-white">{problem.question} = ?</span>
        </label>
        {onRefresh && (
          <button
            type="button"
            onClick={onRefresh}
            title="Get another question"
            className="text-gray-400 hover:text-[#84CC16] transition-colors p-1 flex items-center gap-1 text-xs shrink-0 cursor-pointer"
          >
            <RotateCcw size={12} />
            <span className="text-[10px]">New</span>
          </button>
        )}
      </div>
      <input
        type="number"
        placeholder="Enter answer"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`w-full rounded-xl border border-gray-200 dark:border-gray-700 bg-[#F9FAFB] dark:bg-[#0f1117] px-4 py-2.5 text-sm text-[#111827] dark:text-white placeholder:text-gray-400 focus:outline-none focus:border-[#84CC16] focus:ring-2 focus:ring-[#84CC16]/20 transition-all ${inputClassName}`}
      />
      {error && <p className="text-red-500 text-xs font-medium">{error}</p>}
    </div>
  );
}
