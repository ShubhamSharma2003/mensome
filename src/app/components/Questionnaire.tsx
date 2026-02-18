import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  ChevronLeft, 
  ChevronRight, 
  X, 
  Check,
  AlertCircle,
  Smile,
  Meh,
  Frown
} from "lucide-react";

interface Question {
  id: string;
  type: "rating" | "choice" | "multiselect" | "text";
  question: string;
  subtitle?: string;
  options?: string[];
  min?: number;
  max?: number;
  minLabel?: string;
  maxLabel?: string;
}

const QUESTIONS: Question[] = [
  {
    id: "q1",
    type: "rating",
    question: "How would you rate your overall energy levels this week?",
    subtitle: "Consider your daily activities and fatigue levels",
    min: 1,
    max: 5,
    minLabel: "Very Low",
    maxLabel: "Excellent"
  },
  {
    id: "q2",
    type: "rating",
    question: "How has your sleep quality been?",
    subtitle: "Think about how rested you feel when you wake up",
    min: 1,
    max: 5,
    minLabel: "Poor",
    maxLabel: "Excellent"
  },
  {
    id: "q3",
    type: "choice",
    question: "Did you follow your medication schedule consistently?",
    options: ["Yes, all doses", "Missed 1-2 doses", "Missed 3-5 doses", "Missed more than 5"]
  },
  {
    id: "q4",
    type: "multiselect",
    question: "Did you experience any of these side effects?",
    subtitle: "Select all that apply",
    options: [
      "Nausea or stomach upset",
      "Headache",
      "Dizziness",
      "Skin rash or itching",
      "Fatigue or drowsiness",
      "None of the above"
    ]
  },
  {
    id: "q5",
    type: "choice",
    question: "How well did you follow your diet plan?",
    options: [
      "Followed completely",
      "Followed mostly (80%+)",
      "Followed partially (50-80%)",
      "Struggled to follow (<50%)"
    ]
  },
  {
    id: "q6",
    type: "rating",
    question: "How would you rate your stress levels?",
    min: 1,
    max: 5,
    minLabel: "Very Stressed",
    maxLabel: "Very Calm"
  },
  {
    id: "q7",
    type: "choice",
    question: "Did you complete your lifestyle activities (exercise, meditation)?",
    options: [
      "Yes, all of them",
      "Most of them",
      "Some of them",
      "None of them"
    ]
  },
  {
    id: "q8",
    type: "multiselect",
    question: "What improvements have you noticed?",
    subtitle: "Select all that apply",
    options: [
      "Better energy",
      "Improved sleep",
      "Better digestion",
      "Weight loss",
      "Better mood",
      "Reduced pain/discomfort",
      "No noticeable changes yet"
    ]
  },
  {
    id: "q9",
    type: "text",
    question: "Any additional feedback or concerns?",
    subtitle: "Share anything you'd like your doctor to know"
  }
];

interface QuestionnaireProps {
  weekNumber: number;
  onClose: () => void;
  onSubmit: (answers: Record<string, any>) => void;
}

export function Questionnaire({ weekNumber, onClose, onSubmit }: QuestionnaireProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, any>>({});
  const [direction, setDirection] = useState<"forward" | "backward">("forward");

  const currentQuestion = QUESTIONS[currentIndex];
  const progress = ((currentIndex + 1) / QUESTIONS.length) * 100;

  const handleAnswer = (value: any) => {
    setAnswers({ ...answers, [currentQuestion.id]: value });
  };

  const handleNext = () => {
    if (currentIndex < QUESTIONS.length - 1) {
      setDirection("forward");
      setCurrentIndex(currentIndex + 1);
    } else {
      // Submit
      onSubmit(answers);
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setDirection("backward");
      setCurrentIndex(currentIndex - 1);
    }
  };

  const isAnswered = answers[currentQuestion.id] !== undefined && answers[currentQuestion.id] !== "";
  const canProceed = isAnswered || currentQuestion.type === "text";

  return (
    <div className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-md flex items-center justify-center p-4">
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="w-full max-w-md bg-white rounded-[2.5rem] overflow-hidden shadow-2xl"
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-6 text-white relative">
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 p-2 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/30 transition-colors"
          >
            <X size={20} />
          </button>
          
          <div className="pr-12">
            <h2 className="text-2xl font-bold mb-1">Week {weekNumber} Check-in</h2>
            <p className="text-blue-100 text-sm">Question {currentIndex + 1} of {QUESTIONS.length}</p>
          </div>

          {/* Progress Bar */}
          <div className="mt-4 h-1.5 bg-white/20 rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.3 }}
              className="h-full bg-white rounded-full"
            />
          </div>
        </div>

        {/* Question Content */}
        <div className="p-6 min-h-[400px] flex flex-col">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentQuestion.id}
              initial={{ 
                x: direction === "forward" ? 50 : -50, 
                opacity: 0 
              }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ 
                x: direction === "forward" ? -50 : 50, 
                opacity: 0 
              }}
              transition={{ duration: 0.2 }}
              className="flex-1"
            >
              <div className="mb-6">
                <h3 className="text-lg font-bold text-slate-900 mb-2">
                  {currentQuestion.question}
                </h3>
                {currentQuestion.subtitle && (
                  <p className="text-sm text-slate-500">{currentQuestion.subtitle}</p>
                )}
              </div>

              {/* Rating Type */}
              {currentQuestion.type === "rating" && (
                <div className="space-y-4">
                  <div className="flex justify-between gap-2">
                    {Array.from({ length: currentQuestion.max! - currentQuestion.min! + 1 }, (_, i) => {
                      const value = currentQuestion.min! + i;
                      const isSelected = answers[currentQuestion.id] === value;
                      return (
                        <button
                          key={value}
                          onClick={() => handleAnswer(value)}
                          className={`flex-1 h-16 rounded-2xl border-2 transition-all font-bold text-lg ${
                            isSelected
                              ? "border-blue-500 bg-blue-50 text-blue-600 scale-105 shadow-lg shadow-blue-100"
                              : "border-slate-200 text-slate-600 hover:border-blue-300 hover:bg-blue-50/50"
                          }`}
                        >
                          {value}
                        </button>
                      );
                    })}
                  </div>
                  <div className="flex justify-between text-xs text-slate-400 px-1">
                    <span>{currentQuestion.minLabel}</span>
                    <span>{currentQuestion.maxLabel}</span>
                  </div>
                </div>
              )}

              {/* Choice Type */}
              {currentQuestion.type === "choice" && (
                <div className="space-y-3">
                  {currentQuestion.options?.map((option) => {
                    const isSelected = answers[currentQuestion.id] === option;
                    return (
                      <button
                        key={option}
                        onClick={() => handleAnswer(option)}
                        className={`w-full p-4 rounded-2xl border-2 text-left transition-all flex items-center justify-between ${
                          isSelected
                            ? "border-blue-500 bg-blue-50 text-blue-700"
                            : "border-slate-200 text-slate-700 hover:border-blue-300 hover:bg-slate-50"
                        }`}
                      >
                        <span className="font-medium">{option}</span>
                        {isSelected && (
                          <div className="w-6 h-6 rounded-full bg-blue-500 flex items-center justify-center text-white">
                            <Check size={14} />
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>
              )}

              {/* Multi-Select Type */}
              {currentQuestion.type === "multiselect" && (
                <div className="space-y-3">
                  {currentQuestion.options?.map((option) => {
                    const selected = answers[currentQuestion.id] || [];
                    const isSelected = selected.includes(option);
                    return (
                      <button
                        key={option}
                        onClick={() => {
                          const current = answers[currentQuestion.id] || [];
                          if (isSelected) {
                            handleAnswer(current.filter((item: string) => item !== option));
                          } else {
                            handleAnswer([...current, option]);
                          }
                        }}
                        className={`w-full p-4 rounded-2xl border-2 text-left transition-all flex items-center gap-3 ${
                          isSelected
                            ? "border-blue-500 bg-blue-50 text-blue-700"
                            : "border-slate-200 text-slate-700 hover:border-blue-300 hover:bg-slate-50"
                        }`}
                      >
                        <div className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-all ${
                          isSelected
                            ? "border-blue-500 bg-blue-500"
                            : "border-slate-300"
                        }`}>
                          {isSelected && <Check size={14} className="text-white" />}
                        </div>
                        <span className="font-medium flex-1">{option}</span>
                      </button>
                    );
                  })}
                </div>
              )}

              {/* Text Type */}
              {currentQuestion.type === "text" && (
                <textarea
                  value={answers[currentQuestion.id] || ""}
                  onChange={(e) => handleAnswer(e.target.value)}
                  placeholder="Type your response here..."
                  className="w-full h-48 bg-slate-50 border-2 border-slate-200 rounded-2xl p-4 text-slate-700 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-50 transition-all resize-none"
                />
              )}
            </motion.div>
          </AnimatePresence>

          {/* Navigation Buttons */}
          <div className="flex gap-3 mt-6 pt-6 border-t border-slate-100">
            <button
              onClick={handlePrevious}
              disabled={currentIndex === 0}
              className={`flex items-center gap-2 px-6 py-3 rounded-2xl font-bold transition-all ${
                currentIndex === 0
                  ? "text-slate-300 cursor-not-allowed"
                  : "text-slate-600 hover:bg-slate-50"
              }`}
            >
              <ChevronLeft size={20} />
              Back
            </button>

            <button
              onClick={handleNext}
              disabled={!canProceed}
              className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-2xl font-bold transition-all ${
                canProceed
                  ? "bg-blue-600 text-white shadow-lg shadow-blue-200 hover:bg-blue-700"
                  : "bg-slate-100 text-slate-400 cursor-not-allowed"
              }`}
            >
              {currentIndex === QUESTIONS.length - 1 ? "Submit" : "Next"}
              {currentIndex === QUESTIONS.length - 1 ? <Check size={20} /> : <ChevronRight size={20} />}
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
