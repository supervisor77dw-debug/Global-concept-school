import React, { useState } from 'react';
import type { CityModule } from '../../types';
import { useLanguage } from '../../contexts/LanguageContext';
import { CheckCircleIcon, XMarkIcon } from './Icons';

interface BaliVoiceLabTabProps {
    module: CityModule;
}

type LabeledAudio = {
    filename: string;
    labels: Record<string, string>;
    qualityScore: number;
    ingestedFields: Record<string, string>;
};

const BaliVoiceLabTab: React.FC<BaliVoiceLabTabProps> = ({ module }) => {
    const { t } = useLanguage();
    const { audio, training, hitl } = module.baliDetails!;

    const [labeledAudio, setLabeledAudio] = useState<LabeledAudio | null>(null);

    const simulateLabeling = () => {
        const sessionId = Math.floor(1000 + Math.random() * 9000);
        const uniqueId = Date.now().toString().slice(-6);
        const randomFrequency = 'F' + (Math.floor(Math.random() * 4) + 1);
        const randomEmotion = module.baliDetails?.voice?.emotionTags[Math.floor(Math.random() * 5)] || 'Calm';
        const randomTopic = module.baliDetails?.coaching?.guides![Math.floor(Math.random() * 5)].topic || 'perfectionism';

        const filename = audio.labeling.filenamePattern
            .replace('[F]', randomFrequency)
            .replace('[Emotion]', randomEmotion)
            .replace('[Topic]', randomTopic)
            .replace('[NN]', String(sessionId).padStart(2, '0'))
            .replace('[ID]', uniqueId);
        
        const qualityScore = parseFloat((3.5 + Math.random() * 1.5).toFixed(2)); // Random score between 3.5 and 5.0

        setLabeledAudio({
            filename,
            qualityScore,
            labels: {
                'E1 (Transcript)': 'This is a simulated transcript of the user speaking.',
                'E2 (Emotion)': randomEmotion,
                'E3 (Frequency)': randomFrequency,
                'E4 (Context/Topic)': randomTopic,
                'E5 (Quality)': `${qualityScore} / 5.0`
            },
            ingestedFields: {
                voiceUnitPath: `s3://bucket/voice-units/${filename}`,
                emotionTag: randomEmotion,
                frequencyField: randomFrequency,
                topic: randomTopic,
                transcriptText: 'This is a simulated transcript...',
                duration: `${(3 + Math.random() * 7).toFixed(1)}s`,
                energyScore: `${Math.floor(Math.random() * 100)}`
            }
        });
    };

    return (
        <div className="space-y-12 animate-fade-in">
            {/* Section 1: Audio Labeling & Training */}
            <div>
                <h2 className="text-xl font-bold text-gray-800 dark:text-gray-200 mb-2">{t('bali.voice_lab.labeling.title')}</h2>
                <p className="text-gray-600 dark:text-gray-400 mb-4">{t('bali.voice_lab.labeling.subtitle')}</p>
                <button onClick={simulateLabeling} className="bg-amber-600 text-white font-bold py-2 px-4 rounded-lg">
                    {t('bali.voice_lab.labeling.cta')}
                </button>

                {labeledAudio && (
                    <div className="mt-6 space-y-4">
                        <div className={`p-4 rounded-lg border ${labeledAudio.qualityScore >= audio.labeling.minQualityScore ? 'bg-green-500/10 border-green-500/30' : 'bg-red-500/10 border-red-500/30'}`}>
                            <p className="font-mono text-xs break-all dark:text-gray-300">{labeledAudio.filename}</p>
                            <p className="text-sm font-bold mt-2">
                                {t('bali.voice_lab.labeling.qualityScore')}: {labeledAudio.qualityScore}
                                {labeledAudio.qualityScore >= audio.labeling.minQualityScore
                                    ? <span className="text-green-500 ml-2">({t('bali.voice_lab.labeling.gatePass')})</span>
                                    : <span className="text-red-500 ml-2">({t('bali.voice_lab.labeling.gateFail')})</span>
                                }
                            </p>
                        </div>
                        <div className="p-4 bg-stone-100 dark:bg-gray-700/50 rounded-lg">
                             <h4 className="font-semibold text-gray-700 dark:text-gray-300 mb-2">{t('bali.voice_lab.labeling.generatedLabels')} (E1-E5)</h4>
                             <ul className="text-sm dark:text-gray-400 space-y-1">
                                {Object.entries(labeledAudio.labels).map(([key, value]) => <li key={key}><strong>{key}:</strong> {value}</li>)}
                             </ul>
                        </div>
                         <div className="p-4 bg-stone-100 dark:bg-gray-700/50 rounded-lg">
                             <h4 className="font-semibold text-gray-700 dark:text-gray-300 mb-2">{t('bali.voice_lab.training.ingestedFields')}</h4>
                             <ul className="text-sm font-mono dark:text-gray-400 space-y-1">
                                {Object.entries(labeledAudio.ingestedFields).map(([key, value]) => <li key={key}><strong>{key}:</strong> {value}</li>)}
                             </ul>
                        </div>
                    </div>
                )}
            </div>

            {/* Section 2: HITL Dashboard */}
            <div>
                 <h2 className="text-xl font-bold text-gray-800 dark:text-gray-200 mb-2">{t('bali.voice_lab.hitl.title')}</h2>
                 <p className="text-gray-600 dark:text-gray-400 mb-4">{t('bali.voice_lab.hitl.subtitle', { count: String(hitl.weeklySamples) })}</p>
                 <div className="bg-stone-100 dark:bg-gray-700/50 p-6 rounded-lg space-y-4">
                    {hitl.reviewMetrics.map(metric => {
                        const minScore = hitl.minScores[metric] || (metric.includes('Rate') ? hitl.minScores['EmpathyRate'] : 0);
                        const currentScore = minScore ? parseFloat(((minScore - 0.2) + Math.random() * 0.4).toFixed(2)) : parseFloat((3.5 + Math.random() * 1.5).toFixed(2));
                        const passed = currentScore >= minScore;
                        return (
                            <div key={metric} className="flex justify-between items-center text-sm">
                                <span className="font-semibold text-gray-700 dark:text-gray-300">{metric}</span>
                                <div className="flex items-center space-x-2">
                                    <span className="font-mono">{currentScore.toFixed(2)} / {minScore.toFixed(2)}</span>
                                    {passed ? <CheckCircleIcon className="w-5 h-5 text-green-500" /> : <XMarkIcon className="w-5 h-5 text-red-500" />}
                                </div>
                            </div>
                        );
                    })}
                    <div className="flex justify-between items-center text-sm pt-4 border-t border-gray-200 dark:border-gray-600">
                        <span className="font-semibold text-gray-700 dark:text-gray-300">Ethics Scan</span>
                         <span className="font-bold text-red-500">{t('bali.voice_lab.hitl.flagged')}</span>
                    </div>
                 </div>
            </div>
        </div>
    );
};

export default BaliVoiceLabTab;