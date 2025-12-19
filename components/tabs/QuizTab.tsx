import React, { useState, useEffect, useCallback } from 'react';
import type { CityModule } from '../../types';
import { useProgress } from '../../contexts/ProgressContext';
import { useLanguage } from '../../contexts/LanguageContext';

interface QuizTabProps {
  module: CityModule;
}

const QUIZ_DURATION_PER_QUESTION = 30; // 30 seconds per question

const QuizTab: React.FC<QuizTabProps> = ({ module }) => {
  const { getProgress, updateModuleProgress } = useProgress();
  const { t } = useLanguage();
  const progress = getProgress(module.id);

  const [answers, setAnswers] = useState<Record<number, number>>(progress.quizAnswers || {});
  const [submitted, setSubmitted] = useState(progress.quizScore !== undefined);
  const [timeLeft, setTimeLeft] = useState(() => 
    module.quiz.length > 0 ? module.quiz.length * QUIZ_DURATION_PER_QUESTION : 0
  );
  
  const handleSelectAnswer = (questionIndex: number, choiceIndex: number) => {
    if (submitted) return;
    setAnswers(prev => ({ ...prev, [questionIndex]: choiceIndex }));
  };

  const handleSubmit = useCallback(() => {
    // Prevent re-submission
    if (submitted) return;

    const finalScore = module.quiz.reduce((total, question, index) => {
        return total + (answers[index] === question.correctIndex ? 1 : 0);
    }, 0);
    const passed = finalScore >= (module.quiz.length * 0.6);
    updateModuleProgress(module.id, { 
      quizScore: finalScore, 
      quizAnswers: answers,
      passed: passed,
    });
    setSubmitted(true);
  }, [answers, module.id, module.quiz, updateModuleProgress, submitted]);

  // Timer countdown effect
  useEffect(() => {
    if (submitted || module.quiz.length === 0 || timeLeft <= 0) {
      return;
    }

    const timerId = setInterval(() => {
      setTimeLeft(prevTime => prevTime - 1);
    }, 1000);

    return () => clearInterval(timerId);
  }, [submitted, module.quiz.length]);

  // Effect to trigger submission when time runs out
  useEffect(() => {
    if (timeLeft <= 0 && !submitted && module.quiz.length > 0) {
      handleSubmit();
    }
  }, [timeLeft, submitted, handleSubmit, module.quiz.length]);

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${String(minutes).padStart(2, '0')}:${String(remainingSeconds).padStart(2, '0')}`;
  };
  
  if (module.quiz.length === 0) {
    return <p className="text-gray-500 dark:text-gray-400">{t('quiz.notAvailable')}</p>;
  }
  
  if (submitted) {
    const passed = (progress.quizScore ?? 0) >= (module.quiz.length * 0.6);
    return (
      <div>
        <div className="text-center p-8 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
            <h3 className="text-2xl font-bold mb-2 dark:text-gray-200">{t('quiz.resultTitle')}</h3>
            <p className="text-5xl font-bold text-amber-600 dark:text-amber-400 my-4">{progress.quizScore} / {module.quiz.length}</p>
            <p className={`text-xl font-semibold ${passed ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                {passed ? t('quiz.passed') : t('quiz.failed')}
            </p>
        </div>

        <div className="mt-10 pt-8 border-t border-gray-200 dark:border-gray-700">
            <h4 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-6">{t('quiz.detailedResults')}</h4>
            <div className="space-y-8">
              {module.quiz.map((question, qIndex) => {
                const userAnswerIndex = progress.quizAnswers?.[qIndex];
                const correctAnswerIndex = question.correctIndex;
                
                return (
                  <div key={qIndex}>
                    <p className="font-semibold text-gray-800 dark:text-gray-200">{qIndex + 1}. {question.q}</p>
                    <div className="space-y-3 mt-4">
                      {question.choices.map((choice, cIndex) => {
                        const isCorrectAnswer = cIndex === correctAnswerIndex;
                        const isUserAnswer = cIndex === userAnswerIndex;
                        const isIncorrectUserAnswer = isUserAnswer && !isCorrectAnswer;

                        const baseClasses = "flex items-center p-3 rounded-lg border";
                        let finalClasses = `${baseClasses} bg-gray-50 dark:bg-gray-700 border-gray-200 dark:border-gray-600 text-gray-600 dark:text-gray-300`;
                        let icon = <div className="w-6 h-6 mr-3 flex-shrink-0" />;

                        if (isCorrectAnswer) {
                          finalClasses = `${baseClasses} bg-green-50 dark:bg-green-500/20 border-green-500 dark:border-green-500/30 text-green-900 dark:text-green-300`;
                          icon = <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 mr-3 text-green-600 dark:text-green-400 flex-shrink-0" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>;
                        }

                        if (isIncorrectUserAnswer) {
                          finalClasses = `${baseClasses} bg-red-50 dark:bg-red-500/20 border-red-500 dark:border-red-500/30 text-red-900 dark:text-red-300`;
                          icon = <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 mr-3 text-red-600 dark:text-red-400 flex-shrink-0" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" /></svg>;
                        }
                        
                        return (
                          <div key={cIndex} className={finalClasses}>
                            {icon}
                            <span className="flex-1">{choice}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200">{t('quiz.title')}</h3>
        <div className={`text-xl font-bold px-4 py-1 rounded-full tabular-nums transition-colors duration-300 ${timeLeft < 30 ? 'text-red-600 bg-red-100 dark:text-red-400 dark:bg-red-500/10' : 'text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-700/50'}`}>
            {formatTime(timeLeft)}
        </div>
      </div>

      <p className="text-gray-600 dark:text-gray-400 mb-6">{t('quiz.description')}</p>
      
      <div className="space-y-8">
        {module.quiz.map((question, qIndex) => (
          <div key={qIndex}>
            <p className="font-semibold text-gray-800 dark:text-gray-200 mb-4">{qIndex + 1}. {question.q}</p>
            <div className="space-y-3">
              {question.choices.map((choice, cIndex) => (
                <label key={cIndex} className={`flex items-center p-4 rounded-lg border cursor-pointer transition-colors duration-200 ${answers[qIndex] === cIndex ? 'bg-amber-100 dark:bg-amber-500/20 border-amber-500 dark:border-amber-400' : 'bg-white dark:bg-gray-700/50 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700'}`}>
                  <input
                    type="radio"
                    name={`question-${qIndex}`}
                    className="h-4 w-4 text-amber-600 border-gray-300 dark:border-gray-500 focus:ring-amber-500"
                    checked={answers[qIndex] === cIndex}
                    onChange={() => handleSelectAnswer(qIndex, cIndex)}
                  />
                  <span className="ml-3 text-gray-700 dark:text-gray-300">{choice}</span>
                </label>
              ))}
            </div>
          </div>
        ))}
      </div>
      
      <button 
        onClick={handleSubmit}
        disabled={Object.keys(answers).length !== module.quiz.length}
        className="mt-8 w-full bg-amber-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-amber-700 transition-colors duration-300 disabled:bg-gray-400 dark:disabled:bg-gray-600 disabled:cursor-not-allowed"
      >
        {t('quiz.submit')}
      </button>
    </div>
  );
};

export default QuizTab;