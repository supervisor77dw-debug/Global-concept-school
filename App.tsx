
import React, { useState } from 'react';
import { ThemeProvider } from './contexts/ThemeContext';
import { LanguageProvider } from './contexts/LanguageContext';
import { ProgressProvider } from './contexts/ProgressContext';
import WorldMap from './components/WorldMap';
import ModuleView from './components/ModuleView';
import CollectionView from './components/CollectionView';
import CertificatesView from './components/CertificatesView';
import Header from './components/Header';
import ModuleDrawer from './components/ModuleDrawer';
import { useModules } from './hooks/useModules';
import type { ModuleId, CityModule } from './types';

export type Page = 'map' | 'collection' | 'certificates';

/**
 * AppContent manages the main state and renders the appropriate view.
 * It's wrapped by context providers in the default export.
 */
function AppContent() {
  const [activeModuleId, setActiveModuleId] = useState<ModuleId | null>(null);
  const [drawerModuleId, setDrawerModuleId] = useState<ModuleId | null>(null);
  const [currentPage, setCurrentPage] = useState<Page>('map');
  const { getModuleById } = useModules();

  const activeModule = activeModuleId ? getModuleById(activeModuleId) : null;
  const drawerModule = drawerModuleId ? getModuleById(drawerModuleId) : null;

  const handlePinClick = (module: CityModule) => {
    setActiveModuleId(null); // Ensure no module is active
    setCurrentPage('map'); // Stay on map page
    setDrawerModuleId(module.id);
  };

  const handleCloseDrawer = () => {
    setDrawerModuleId(null);
  };

  const handleOpenModule = () => {
    if (drawerModuleId) {
      setActiveModuleId(drawerModuleId);
      setDrawerModuleId(null);
    }
  };
  
  const handleOpenModuleById = (moduleId: ModuleId) => {
    setActiveModuleId(moduleId);
  };

  const handleBack = () => {
    setActiveModuleId(null);
  };
  
  const handleSetCurrentPage = (page: Page) => {
    // Reset views when switching main pages
    setActiveModuleId(null);
    setDrawerModuleId(null);
    setCurrentPage(page);
  };

  let mainContent;
  if (activeModule) {
    mainContent = <ModuleView module={activeModule} onBack={handleBack} />;
  } else {
    switch (currentPage) {
      case 'collection':
        mainContent = <CollectionView onOpenModule={handleOpenModuleById} />;
        break;
      case 'certificates':
        mainContent = <CertificatesView onOpenModule={handleOpenModuleById} />;
        break;
      case 'map':
      default:
        mainContent = <WorldMap onPinClick={handlePinClick} />;
        break;
    }
  }

  return (
    <div className="flex flex-col h-screen bg-stone-100 dark:bg-gray-900 font-sans">
      <Header currentPage={currentPage} setCurrentPage={handleSetCurrentPage} />
      <main className="flex-1 overflow-y-auto relative">
        {mainContent}
        {drawerModule && (
          <ModuleDrawer
            module={drawerModule}
            isOpen={!!drawerModuleId}
            onClose={handleCloseDrawer}
            onOpenModule={handleOpenModule}
          />
        )}
      </main>
    </div>
  );
}

/**
 * The main App component that provides all necessary contexts.
 */
export default function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <ProgressProvider>
          <AppContent />
        </ProgressProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
}
