import React from 'react';
import type { Submodule } from '../data/submodules';
import { ArrowLeftIcon } from '../Icons';
import { useLanguage } from '../../../contexts/LanguageContext';
import FrankfurtServiceModuleView from '../sv/views/ServiceModuleView';

interface SubmoduleDetailViewProps {
    submodule: Submodule;
    onBack: () => void;
}

const SubmoduleDetailView: React.FC<SubmoduleDetailViewProps> = ({ submodule, onBack }) => {
    const { t } = useLanguage();

    const renderContent = () => {
        switch(submodule.id) {
            case 14:
                return <FrankfurtServiceModuleView submodule={submodule} />;
            default:
                return (
                    <div className="mt-6 prose prose-invert max-w-none text-gray-300">
                        <p>{submodule.content}</p>
                        {/* In a real app, this would render markdown or more complex content */}
                    </div>
                );
        }
    };

    return (
        <div className="animate-fade-in">
            <button onClick={onBack} className="flex items-center text-sm text-gray-400 hover:text-white mb-6 group">
                <ArrowLeftIcon className="w-5 h-5 mr-2" />
                {t('frankfurt.submodules.back')}
            </button>
            <h2 className="text-3xl font-bold text-white">{submodule.title}</h2>
            <p className="text-amber-300 mt-1">{submodule.description}</p>
            {renderContent()}
        </div>
    );
};

export default SubmoduleDetailView;