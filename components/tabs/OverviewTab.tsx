import React from 'react';
import type { CityModule } from '../../types';
import { useLanguage } from '../../contexts/LanguageContext';

interface OverviewTabProps {
  module: CityModule;
}

const InfoCard: React.FC<{ title: string; value: string; icon: React.ReactElement }> = ({ title, value, icon }) => (
    <div className="bg-stone-100/50 dark:bg-gray-700/50 rounded-lg p-4 flex items-center">
        <div className="p-2 bg-amber-100 dark:bg-amber-500/20 rounded-full mr-4">
            {/* FIX: Cast icon to React.ReactElement<any> to resolve TypeScript error.
            This allows adding a className prop to the SVG element passed as a prop,
            which is a safe operation for intrinsic SVG elements. */}
            {React.cloneElement(icon as React.ReactElement<any>, { className: "w-6 h-6 text-amber-600 dark:text-amber-400"})}
        </div>
        <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">{title}</p>
            <p className="font-semibold text-gray-800 dark:text-gray-200">{value}</p>
        </div>
    </div>
);


const OverviewTab: React.FC<OverviewTabProps> = ({ module }) => {
  const { t } = useLanguage();
  return (
    <div className="space-y-8">
      <div>
        <img src={module.overview.heroImage} alt={module.theme} className="w-full h-64 object-cover rounded-lg" />
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <InfoCard 
            title={t('overview.duration')} 
            value={module.overview.duration}
            icon={<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>}
        />
        <InfoCard 
            title={t('overview.scope')} 
            value={module.overview.scope}
            icon={<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h7"></path></svg>}
        />
      </div>

      <div>
        <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mb-4">{t('overview.goals')}</h3>
        <ul className="space-y-3">
          {module.learnGoals.length > 0 ? module.learnGoals.map((goal, index) => (
            <li key={index} className="flex items-start">
              <svg className="w-6 h-6 text-amber-500 dark:text-amber-400 mr-3 flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
              <span className="text-gray-600 dark:text-gray-300">{goal}</span>
            </li>
          )) : <p className="text-gray-500 dark:text-gray-400">{t('overview.goalsComingSoon')}</p>}
        </ul>
      </div>
    </div>
  );
};

export default OverviewTab;