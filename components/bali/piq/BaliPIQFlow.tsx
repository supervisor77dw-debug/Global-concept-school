import React, { useState, useMemo, useEffect } from 'react';
import type { CityModule, BaliPIQ, BaliPIQLevel } from '../../../types';
import { useProgress } from '../../../contexts/ProgressContext';
import { useLanguage } from '../../../contexts/LanguageContext';
import { SparklesIcon, ArrowLeftIcon } from '../Icons';

// Mock data for 40 questions with 4 choices each. In a real app, this would come from a CMS.
const mockPIQQuestions = Array.from({ length: 40 }, (_, i) => ({
    id: i + 1,
    text: `This is question number ${i + 1}. Please select the best option that applies to you.`,
    options: ['Option A', 'Option B', 'Option C', 'Option D']
}));

interface BaliPIQFlowProps {
    module: CityModule;
    onComplete: () => void;
}

const BaliPIQFlow: React.FC<BaliPIQFlowProps> = ({ module, onComplete }) => {
    const { getProgress, updateModuleProgress } = useProgress();
    const { t } = useLanguage();
    const piqConfig = module.baliDetails?.piq;

    const [step, setStep] = useState(0); // 0: intro, 1-40: questions, 41: result
    const [answers, setAnswers] = useState<Record<number, number>>({});
    const [resultData, setResultData] = useState<{ score: number, level: BaliPIQLevel } | null>(null);

    useEffect(() => {
        // Simulate music playback based on identity config
        if (module.baliDetails?.identity) {
            console.log(`Music playing at ${module.baliDetails.identity.frequencyHz}Hz with tags: ${module.baliDetails.identity.musicStyleTags.join(', ')}`);
        }
    }, [module.baliDetails?.identity]);

    const currentQuestionIndex = step - 1;
    const currentQuestion = mockPIQQuestions[currentQuestionIndex];
    const currentPhase = piqConfig?.structure.find(p => currentQuestionIndex + 1 >= p.range[0] && currentQuestionIndex + 1 <= p.range[1]);

    const handleAnswer = (optionIndex: number) => {
        // Simulate scoring from 1-5. We'll randomly assign a score from the scale.
        const score = Math.floor(Math.random() * (piqConfig!.scoring.scale[1] - piqConfig!.scoring.scale[0] + 1)) + piqConfig!.scoring.scale[0];
        setAnswers(prev => ({ ...prev, [currentQuestion.id]: score }));

        if (step === piqConfig!.questions) {
            // Last question answered, evaluate results
            evaluatePIQ({ ...answers, [currentQuestion.id]: score });
        } else {
            setStep(step + 1);
        }
    };

    const evaluatePIQ = (finalAnswers: Record<number, number>) => {
        const totalScore = Object.values(finalAnswers).reduce((sum, score) => sum + score, 0);
        const level = piqConfig!.levels.find(l => totalScore >= l.min && totalScore <= l.max)!;
        setResultData({ score: totalScore, level });

        // Persist progress
        const progress = getProgress('bali');
        updateModuleProgress('bali', {
            baliProgress: {
                ...progress.baliProgress!,
                piqScore: totalScore,
                piqLevelKey: level.nameKey,
            }
        });

        // Simulate Passport integration
        const passportPayload = {
            score: totalScore,
            level: level.nameKey,
            date: new Date().toISOString(),
            reportLink: `/reports/piq/bali/${Date.now()}.pdf`
        };
        console.log("Writing to Global Passport:", passportPayload);
        localStorage.setItem('globalPassport.piq.bali', JSON.stringify(passportPayload));

        setStep(step + 1); // Move to result screen
    };

    const handleExportPDF = () => {
        alert(`Your report "${t(piqConfig!.reportTitleKey)}" is being generated.`);
        // Simulate PDF link
        const pdfContent = `<h1>${t(piqConfig!.reportTitleKey)}</h1><h2>${t(piqConfig!.reportSubtitleKey)}</h2><p>Score: ${resultData?.score}</p><p>Level: ${t(resultData?.level.nameKey || '')}</p>`;
        const blob = new Blob([pdfContent], { type: 'text/html' });
        const url = URL.createObjectURL(blob);
        window.open(url, '_blank');
    };

    const progressPercentage = (step / piqConfig!.questions) * 100;

    // Render Intro
    if (step === 0) {
        return (
            <div className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-xl text-center animate-fade-in border-t-4 border-amber-400">
                <SparklesIcon className="w-12 h-12 text-amber-400 mx-auto mb-4" />
                <h2 className="text-3xl font-bold text-gray-800 dark:text-white">{t('piq.intro.title')}</h2>
                <p className="text-gray-500 dark:text-gray-400 mt-2 italic">"{t('piq.intro.motto')}"</p>
                <button
                    onClick={() => setStep(1)}
                    className="mt-8 bg-amber-400 text-black font-bold py-3 px-8 rounded-lg hover:bg-amber-300 transition-colors"
                >
                    {t('piq.intro.cta')}
                </button>
            </div>
        );
    }

    // Render Result
    if (step > piqConfig!.questions && resultData) {
         return (
             <div className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-xl text-center animate-fade-in border-t-4 border-amber-400">
                <h2 className="text-3xl font-bold text-gray-800 dark:text-white">{t('piq.result.title')}</h2>
                <div className="my-8">
                    <p className="text-gray-500 dark:text-gray-400 uppercase text-sm font-bold">{t('piq.result.score')}</p>
                    <p className="text-7xl font-bold text-amber-500">{resultData.score}</p>
                    <p className="text-gray-500 dark:text-gray-400">/ {piqConfig?.scoring.max}</p>
                </div>
                <div className="mb-8">
                     <p className="text-gray-500 dark:text-gray-400 uppercase text-sm font-bold">{t('piq.result.level')}</p>
                     <p className="text-2xl font-semibold text-gray-700 dark:text-gray-200">{t(resultData.level.nameKey)}</p>
                </div>
                <div className="space-y-4">
                     <button onClick={handleExportPDF} className="w-full bg-amber-400 text-black font-bold py-3 px-4 rounded-lg hover:bg-amber-300">
                        {t('piq.report.download')}
                    </button>
                     <button onClick={onComplete} className="w-full bg-transparent text-gray-500 dark:text-gray-400 font-semibold py-2 px-4 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700">
                        {t('piq.back')}
                    </button>
                </div>
            </div>
        );
    }
    
    // Render Question
    return (
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-xl animate-fade-in border-t-4 border-amber-400">
            {/* Header and Progress */}
            <div className="mb-6">
                <div className="flex justify-between items-center mb-2">
                    <h3 className="font-bold text-amber-500 dark:text-amber-400">{t(currentPhase!.titleKey)}</h3>
                    <p className="text-sm font-semibold text-gray-500 dark:text-gray-400">{t('piq.question', { current: String(step), total: String(piqConfig?.questions) })}</p>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div className="bg-amber-400 h-2 rounded-full" style={{ width: `${progressPercentage}%` }}></div>
                </div>
            </div>

            {/* Question */}
            <p className="text-lg text-gray-700 dark:text-gray-200 min-h-[6rem]">{currentQuestion.text}</p>

            {/* Options */}
            <div className="mt-8 space-y-3">
                {currentQuestion.options.map((option, index) => (
                    <button
                        key={index}
                        onClick={() => handleAnswer(index)}
                        className="w-full text-left p-4 bg-stone-100 dark:bg-gray-700/50 rounded-lg border-2 border-transparent hover:border-amber-400 hover:bg-amber-50 dark:hover:bg-amber-400/10 transition-colors"
                    >
                        <span className="font-semibold text-gray-800 dark:text-gray-300">{option}</span>
                    </button>
                ))}
            </div>

            <button onClick={onComplete} className="mt-8 flex items-center text-sm text-gray-500 dark:text-gray-400 hover:text-gray-800 dark:hover:text-white">
                <ArrowLeftIcon className="w-4 h-4 mr-2" /> Abort Assessment
            </button>
        </div>
    );
};

export default BaliPIQFlow;
