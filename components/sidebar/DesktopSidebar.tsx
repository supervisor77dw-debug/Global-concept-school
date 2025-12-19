
import React from 'react';
import LanguageSwitcher from '../LanguageSwitcher';
import ThemeSwitcher from '../ThemeSwitcher';
import CollectionCard from './CollectionCard';
import CertificatesCard from './CertificatesCard';
import { useLanguage } from '../../contexts/LanguageContext';

interface DesktopSidebarProps {
  currentPage: 'map' | 'collection';
  setCurrentPage: (page: 'map' | 'collection') => void;
}

const NavItem: React.FC<{
  label: string;
  isActive: boolean;
  onClick: () => void;
  icon: React.ReactElement;
}> = ({ label, isActive, onClick, icon }) => (
  <button
    onClick={onClick}
    className={`flex items-center w-full text-left px-4 py-3 rounded-lg transition-colors duration-200 ${
      isActive
        ? 'bg-amber-500/10 text-amber-500 dark:bg-amber-400/20 dark:text-amber-300'
        : 'text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700/50'
    }`}
  >
    {/* FIX: Cast icon to React.ReactElement<any> to resolve TypeScript error. */}
    {React.cloneElement(icon as React.ReactElement<any>, { className: 'w-6 h-6 mr-3' })}
    <span className="font-semibold">{label}</span>
  </button>
);

const DesktopSidebar: React.FC<DesktopSidebarProps> = ({ currentPage, setCurrentPage }) => {
  const { t } = useLanguage();

  return (
    <aside className="hidden md:flex flex-col w-72 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 p-6 flex-shrink-0">
      <div className="flex items-center mb-10">
        <div className="w-10 h-10 bg-amber-500 rounded-lg mr-3"></div>
        <h1 className="text-xl font-bold text-gray-800 dark:text-gray-200">Global Concept</h1>
      </div>

      <nav className="space-y-2">
        <NavItem
          label={t('sidebar.map')}
          isActive={currentPage === 'map'}
          onClick={() => setCurrentPage('map')}
          icon={<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2h10a2 2 0 002-2v-1a2 2 0 012-2h1.945M7.707 4.293l1.414 1.414a1 1 0 01-1.414 1.414l-1.414-1.414a1 1 0 011.414-1.414zm10 10a1 1 0 011.414 0l1.414 1.414a1 1 0 01-1.414 1.414l-1.414-1.414a1 1 0 010-1.414zM12 3a1 1 0 011 1v2a1 1 0 11-2 0V4a1 1 0 011-1zm0 16a1 1 0 011 1v2a1 1 0 11-2 0v-2a1 1 0 011-1z" /></svg>}
        />
        <NavItem
          label={t('sidebar.collection')}
          isActive={currentPage === 'collection'}
          onClick={() => setCurrentPage('collection')}
          icon={<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" /></svg>}
        />
      </nav>

      <div className="mt-auto space-y-6">
        <CollectionCard />
        <CertificatesCard />

        <div className="flex items-center justify-between pt-6 border-t border-gray-200 dark:border-gray-700">
          <LanguageSwitcher />
          <ThemeSwitcher />
        </div>
      </div>
    </aside>
  );
};

export default DesktopSidebar;