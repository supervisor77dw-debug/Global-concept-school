
import React from 'react';
import type { CityModule } from '../../../types';
import { useProgress } from '../../../contexts/ProgressContext';
import { useLanguage } from '../../../contexts/LanguageContext';
import BurjProgressBar from '../components/BurjProgressBar';
import Passport from '../components/Passport';

const DubaiHomeTab: React.FC<{ module: CityModule }> = ({ module }) => {
    const { getProgress } = useProgress();
    const { t } = useLanguage();
    const progress = getProgress(module.id).dubaiProgress;

    const totalLessons = 35; // Mock total number of lessons in Dubai module
    const lessonsCompleted = progress?.lessonsCompleted.length || 0;
    const progressPercentage = (lessonsCompleted / totalLessons) * 100;

    return (
        <div className="space-y-10 animate-fade-in">
            <div className="text-center">
                <h2 className="text-2xl font-bold text-white mb-2">{t('dubai.home.progressTitle')}</h2>
                <p className="text-gray-400">Jede abgeschlossene Lektion bringt dich näher an die Spitze.</p>
            </div>
            
            <div className="flex justify-center">
                <BurjProgressBar percentage={progressPercentage} />
            </div>

            <div>
                <h3 className="text-xl font-bold text-white mb-4 text-center">{t('dubai.home.passportTitle')}</h3>
                <Passport lessonsCompleted={lessonsCompleted} totalLessons={totalLessons} />
            </div>

             <div>
                <h3 className="text-xl font-bold text-white mb-4 text-center">Heutiger Impuls</h3>
                 <div className="max-w-xl mx-auto bg-gray-800/50 border border-blue-400/10 rounded-lg p-6 text-center">
                    <p className="font-semibold text-blue-300">"Eine Vision ohne Strategie bleibt eine Illusion."</p>
                    <p className="text-gray-400 mt-2 text-sm">Deine Aufgabe heute: Überprüfe eine Kennzahl in deinem Geschäft. Was erzählt sie dir?</p>
                 </div>
            </div>
        </div>
    );
};

export default DubaiHomeTab;
