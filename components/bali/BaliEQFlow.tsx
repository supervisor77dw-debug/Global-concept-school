
import React, { useState } from 'react';
import { getEQAnalysis } from './services/eqAI';
import EQResultChart from './components/EQResultChart';
import LotusAnimation from './components/LotusAnimation';

const BaliEQFlow: React.FC = () => {
    const [step, setStep] = useState(0);
    const [answers, setAnswers] = useState<number[]>([]);
    const [result, setResult] = useState<any | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    const questions = ["Question 1", "Question 2", "Question 3"];

    const handleAnswer = (answer: number) => {
        const newAnswers = [...answers, answer];
        setAnswers(newAnswers);
        if (step < questions.length - 1) {
            setStep(step + 1);
        } else {
            handleSubmit(newAnswers);
        }
    };

    const handleSubmit = async (finalAnswers: number[]) => {
        setIsLoading(true);
        const analysis = await getEQAnalysis(finalAnswers);
        setResult(analysis);
        setIsLoading(false);
        setStep(step + 1);
    };

    if (isLoading) {
        return (
            <div className="text-center">
                <LotusAnimation />
                <p className="text-lg font-semibold text-amber-600 dark:text-amber-400 mt-4">Analyzing your flow...</p>
            </div>
        );
    }
    
    if (result) {
        return <EQResultChart data={result} />;
    }

    return (
        <div className="text-center">
            <h3 className="text-xl font-semibold mb-4">{questions[step]}</h3>
            <div className="flex justify-center space-x-4">
                {[1,2,3,4,5].map(val => (
                    <button key={val} onClick={() => handleAnswer(val)} className="w-12 h-12 rounded-full border-2 border-amber-500 text-amber-500 font-bold hover:bg-amber-500 hover:text-white transition-colors">
                        {val}
                    </button>
                ))}
            </div>
        </div>
    );
};

export default BaliEQFlow;
