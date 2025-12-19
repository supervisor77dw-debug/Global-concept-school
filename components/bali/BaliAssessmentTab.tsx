import React, { useState } from 'react';
import type { CityModule } from '../../types';
import { useProgress } from '../../contexts/ProgressContext';
import { useLanguage } from '../../contexts/LanguageContext';
import BaliEQFlow from './BaliEQFlow';
import BaliPIQFlow from './piq/BaliPIQFlow';


interface BaliAssessmentTabProps {
    module: CityModule;
}

const BaliAssessmentTab: React.FC<BaliAssessmentTabProps> = ({ module }) => {
    const { getProgress } = useProgress();
    const { t } = useLanguage();
    const progress = getProgress('bali');
    const baliProgress = progress.baliProgress;

    const [isTakingPIQ, setIsTakingPIQ] = useState(false);

    const modulePassed = progress.passed;
    const piqTaken = baliProgress?.piqScore !== undefined;

    if (isTakingPIQ) {
        return <BaliPIQFlow module={module} onComplete={() => setIsTakingPIQ(false)} />;
    }

    return (
        <div>
            <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4">EQ Flow Assessment</h2>
            <p className="text-gray-600 dark:text-gray-400 mb-6">Discover your emotional intelligence profile to unlock deeper self-awareness.</p>
            <BaliEQFlow />

            {modulePassed && (
                <div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-700">
                    <div className="text-center p-8 bg-stone-100 dark:bg-gray-700/50 rounded-lg">
                        <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-2">Prestige I.Q. Assessment</h2>
                        {piqTaken ? (
                            <>
                                <p className="text-gray-600 dark:text-gray-400 mb-4">You have completed the assessment.</p>
                                <div className="text-left max-w-sm mx-auto bg-white dark:bg-gray-800 p-4 rounded-md shadow-inner">
                                    <p className="font-semibold text-gray-800 dark:text-gray-200">Your Score: <span className="font-bold text-amber-600 dark:text-amber-400">{baliProgress?.piqScore} / 200</span></p>
                                    <p className="font-semibold text-gray-800 dark:text-gray-200">Your Level: <span className="font-bold text-amber-600 dark:text-amber-400">{t(baliProgress?.piqLevelKey || '')}</span></p>
                                </div>
                                <button
                                    onClick={() => setIsTakingPIQ(true)}
                                    className="mt-6 bg-amber-600 text-white font-bold py-2 px-6 rounded-lg hover:bg-amber-700 transition-colors"
                                >
                                    Retake P.I.Q.
                                </button>
                            </>
                        ) : (
                            <>
                                <p className="text-gray-600 dark:text-gray-400 mb-4">Congratulations on completing the module! You have unlocked the final Prestige I.Q. assessment.</p>
                                <button
                                    onClick={() => setIsTakingPIQ(true)}
                                    className="bg-amber-600 text-white font-bold py-3 px-8 rounded-lg hover:bg-amber-700 transition-colors"
                                >
                                    Start P.I.Q. Assessment
                                </button>
                            </>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default BaliAssessmentTab;