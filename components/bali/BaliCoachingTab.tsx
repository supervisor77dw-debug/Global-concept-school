
import React, { useState, useEffect } from 'react';
import type { CityModule, CoachingSession } from '../../types';
import { useProgress } from '../../contexts/ProgressContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { CoachingIcon, XMarkIcon, SparklesIcon, ArrowRightIcon, SpeakerWaveIcon, ClockIcon } from './Icons';
import { I18nText } from './common/I18nText';

interface BaliCoachingTabProps {
    module: CityModule;
}

const BaliCoachingTab: React.FC<BaliCoachingTabProps> = ({ module }) => {
    const { getProgress, updateModuleProgress } = useProgress();
    const { t } = useLanguage();
    const progress = getProgress('bali').baliProgress;

    const [view, setView] = useState<'idle' | 'session' | 'consent'>('idle');
    const [selectedTopic, setSelectedTopic] = useState<any>(null);
    const [sessionStep, setSessionStep] = useState(0);
    const [showSilentMoment, setShowSilentMoment] = useState(false);
    
    const coachingGuides = module.baliDetails?.coaching?.guides || [];
    const frequencies = module.baliDetails?.voice?.frequencies || ['F1', 'F2', 'F3', 'F4'];
    const sessionPhases = [
        { nameKey: "bali.coaching.phase.awareness", frequency: frequencies[0] },
        { nameKey: "bali.coaching.phase.validation", frequency: frequencies[1] },
        { nameKey: "bali.coaching.phase.elevation", frequency: frequencies[2] },
        { nameKey: "bali.coaching.phase.empowerment", frequency: frequencies[3] }
    ];

    useEffect(() => {
        // FIX: Replaced NodeJS.Timeout with ReturnType<typeof setTimeout> to use the appropriate browser-compatible type for the timer ID.
        let timer: ReturnType<typeof setTimeout>;
        if (view === 'session' && sessionStep < sessionPhases.length) {
            // Show silent moment for 5 seconds after the first phase (awareness)
            if (sessionStep === 1 && !showSilentMoment) {
                setShowSilentMoment(true);
                timer = setTimeout(() => {
                    setShowSilentMoment(false);
                    setSessionStep(s => s + 1);
                }, module.baliDetails?.voice?.silentMoments.minSec! * 1000);
            } else {
                 timer = setTimeout(() => {
                    setSessionStep(s => s + 1);
                }, 3000); // Move to next phase after 3 seconds
            }
        } else if (view === 'session' && sessionStep >= sessionPhases.length) {
            // Session ends
            setTimeout(() => {
                // Here you would save the session results
                setView('idle');
                setSelectedTopic(null);
                setSessionStep(0);
            }, 4000);
        }
        return () => clearTimeout(timer);
    }, [view, sessionStep, showSilentMoment, sessionPhases.length]);


    const handleStartSession = (guide: any) => {
        setSelectedTopic(guide);
        setView('session');
    };

    if (view === 'session' && selectedTopic) {
        return (
            <div className="animate-fade-in text-center flex flex-col items-center justify-center p-8 bg-stone-50 dark:bg-gray-700/20 rounded-lg min-h-[400px]">
                {sessionStep < sessionPhases.length ? (
                    <>
                        {showSilentMoment ? (
                             <>
                                <ClockIcon className="w-16 h-16 text-amber-500/50 dark:text-amber-400/50 mb-4 animate-pulse" />
                                <h3 className="text-xl font-bold text-gray-700 dark:text-gray-300">
                                    <I18nText k="bali.coaching.silentMoment.title" />
                                </h3>
                                <p className="text-gray-500 dark:text-gray-400"><I18nText k="bali.coaching.silentMoment.body" /></p>
                            </>
                        ) : (
                            <>
                                <div className="mb-4">
                                    <span className="px-3 py-1 text-sm font-bold text-amber-800 dark:text-black bg-amber-400 rounded-full">
                                        <I18nText k="bali.coaching.frequency" />: {sessionPhases[sessionStep].frequency}
                                    </span>
                                </div>
                                <SpeakerWaveIcon className="w-16 h-16 text-amber-500 dark:text-amber-400 mb-4" />
                                <h3 className="text-xl font-bold text-gray-700 dark:text-gray-300">
                                    <I18nText k={sessionPhases[sessionStep].nameKey} />
                                </h3>
                                <p className="text-gray-500 dark:text-gray-400 mt-2">
                                    {t('bali.coaching.session.simulating')} "{t(`bali.coaching.topic.${selectedTopic.topic}`)}" ({sessionStep + 1}/{sessionPhases.length})
                                </p>
                                {sessionStep === 2 && <p className="text-xs text-cyan-500 mt-2"><I18nText k="voice.deepConnection.remember" /></p>}
                            </>
                        )}
                    </>
                ) : (
                    <>
                         <SparklesIcon className="w-16 h-16 text-amber-500 dark:text-amber-400 mb-4" />
                         <h3 className="text-xl font-bold text-gray-700 dark:text-gray-300">
                            <I18nText k="bali.coaching.session.closing" />
                         </h3>
                         <p className="text-gray-500 dark:text-gray-400 mt-2 italic">
                            "<I18nText k={module.baliDetails?.voice?.endingScriptKey!} />"
                         </p>
                    </>
                )}
            </div>
        );
    }

    return (
        <div className="animate-fade-in">
            <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-2"><I18nText k="bali.coaching.title" /></h2>
            <p className="text-gray-600 dark:text-gray-400 mb-6"><I18nText k="bali.coaching.subtitle" /></p>

            <div className="space-y-3">
                {coachingGuides.map(guide => (
                    <button 
                        key={guide.topic} 
                        onClick={() => handleStartSession(guide)} 
                        className="w-full bg-stone-100 dark:bg-gray-700/50 p-4 rounded-lg text-left hover:bg-stone-200 dark:hover:bg-gray-700 transition-colors flex justify-between items-center"
                    >
                        <div>
                            <p className="text-xs font-bold text-amber-600 dark:text-amber-400 uppercase">
                                <I18nText k={`bali.coaching.method.${guide.method.toLowerCase()}`} />
                            </p>
                            <h3 className="font-bold text-lg text-gray-800 dark:text-gray-200">
                                <I18nText k={`bali.coaching.topic.${guide.topic}`} />
                            </h3>
                        </div>
                        <ArrowRightIcon className="w-6 h-6 text-gray-400" />
                    </button>
                ))}
            </div>
        </div>
    );
};

export default BaliCoachingTab;