
import { useMemo } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import type { CityModule, ModuleId } from '../types';

// Import all module manifests
import { getManifest as getBaliManifest } from '../components/bali/manifest';
import { getManifest as getMailandManifest } from '../components/mailand/manifest';
import { getManifest as getKapstadtManifest } from '../components/kapstadt/manifest';
import { getManifest as getIbizaManifest } from '../modules/ibiza/manifest';
import { getManifest as getTokioManifest } from '../modules/tokio/manifest';
import { getManifest as getNewYorkManifest } from '../components/newyork/manifest';
import { getManifest as getLosAngelesManifest } from '../components/losangeles/manifest';
import { getManifest as getBrusselsManifest } from '../components/brussels/manifest';
import { getManifest as getMiamiManifest } from '../components/miami/manifest';
import { getManifest as getWarsawManifest } from '../components/warsaw/manifest';
import { getManifest as getDubaiManifest } from '../modules/dubai/manifest';
import { getManifest as getZuerichManifest } from '../modules/zuerich/manifest';
import { getManifest as getBerlinManifest } from '../modules/berlin/manifest';
import { getManifest as getFrankfurtManifest } from '../components/frankfurt/manifest';


const manifestGetters = [
  getBaliManifest,
  getMailandManifest,
  getKapstadtManifest,
  getIbizaManifest,
  getTokioManifest,
  getNewYorkManifest,
  getLosAngelesManifest,
  getBrusselsManifest,
  getMiamiManifest,
  getWarsawManifest,
  getDubaiManifest,
  getZuerichManifest,
  getBerlinManifest,
  getFrankfurtManifest,
];

export const useModules = () => {
  const { language } = useLanguage();

  const modules: CityModule[] = useMemo(() => {
    return manifestGetters.map(getter => getter(language));
  }, [language]);

  const modulesById = useMemo(() => {
    return modules.reduce((acc, module) => {
      acc[module.id] = module;
      return acc;
    }, {} as Record<ModuleId, CityModule>);
  }, [modules]);

  const getModuleById = (id: ModuleId): CityModule | undefined => {
    return modulesById[id];
  };

  return { modules, getModuleById };
};