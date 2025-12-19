
import React from 'react';
import type { CityModule } from '../types';

// Import all the different module views
import DefaultModuleView from './DefaultModuleView';
import BaliModuleView from './bali/BaliModuleView';
import MailandModuleView from './mailand/MailandModuleView';
import KapstadtModuleView from './kapstadt/KapstadtModuleView';
import IbizaModuleView from '../modules/ibiza/IbizaModuleView';
import TokioModuleView from '../modules/tokio/TokioModuleView';
import NewYorkModuleView from './newyork/NewYorkModuleView';
import LosAngelesModuleView from './losangeles/LosAngelesModuleView';
import BrusselsModuleView from './brussels/BrusselsModuleView';
import MiamiModuleView from './miami/MiamiModuleView';
import WarsawModuleView from './warsaw/WarsawModuleView';
import DubaiModuleView from '../modules/dubai/DubaiModuleView';
import ZurichModuleView from '../modules/zuerich/ZurichModuleView';
import BerlinModuleView from '../modules/berlin/BerlinModuleView';
import FrankfurtModuleView from './frankfurt/FrankfurtModuleView';


interface ModuleViewProps {
  module: CityModule;
  onBack: () => void;
}

const ModuleView: React.FC<ModuleViewProps> = ({ module, onBack }) => {
  switch (module.id) {
    case 'bali':
      return <BaliModuleView module={module} onBack={onBack} />;
    case 'mailand':
      return <MailandModuleView module={module} onBack={onBack} />;
    case 'kapstadt':
      return <KapstadtModuleView module={module} onBack={onBack} />;
    case 'ibiza':
        return <IbizaModuleView module={module} onBack={onBack} />;
    case 'tokio':
        return <TokioModuleView module={module} onBack={onBack} />;
    case 'new-york':
        return <NewYorkModuleView module={module} onBack={onBack} />;
    case 'los-angeles':
        return <LosAngelesModuleView module={module} onBack={onBack} />;
    case 'brussels':
        return <BrusselsModuleView module={module} onBack={onBack} />;
    case 'miami':
        return <MiamiModuleView module={module} onBack={onBack} />;
    case 'warsaw':
        return <WarsawModuleView module={module} onBack={onBack} />;
    case 'dubai':
        return <DubaiModuleView module={module} onBack={onBack} />;
    case 'zuerich':
        return <ZurichModuleView module={module} onBack={onBack} />;
    case 'berlin':
        return <BerlinModuleView module={module} onBack={onBack} />;
    case 'frankfurt':
      return <FrankfurtModuleView module={module} onBack={onBack} />;
    // Add cases for other specific modules here
    default:
      return <DefaultModuleView module={module} onBack={onBack} />;
  }
};

export default ModuleView;