import React from 'react';
import type { Submodule } from '../../data/submodules';
import { useLanguage } from '../../../../contexts/LanguageContext';
import { flags } from '../flags';
import ServicePlanGenerator from '../tools/ServicePlanGenerator';
import DigitalLoyaltyCard from '../tools/DigitalLoyaltyCard';

interface ServiceModuleViewProps {
    submodule: Submodule;
}

const SectionWrapper: React.FC<{ title: string; children: React.ReactNode; isFlagged: boolean }> = ({ title, children, isFlagged }) => {
    if (!isFlagged) return null;
    return (
        <div className="bg-gray-800/50 p-6 rounded-lg border border-amber-300/10">
            <h3 className="text-lg font-semibold text-amber-300">{title}</h3>
            <div className="mt-4">{children}</div>
        </div>
    );
};

const FrankfurtServiceModuleView: React.FC<ServiceModuleViewProps> = ({ submodule }) => {
    const { t } = useLanguage();
    
    return (
        <div className="mt-8 space-y-8">
            <SectionWrapper title={t('frankfurt.service.planner.title')} isFlagged={flags.frankfurt.sv.servicePlanner}>
                <ServicePlanGenerator />
            </SectionWrapper>
            
            <SectionWrapper title={t('frankfurt.service.loyalty.title')} isFlagged={flags.frankfurt.sv.loyalty}>
                <DigitalLoyaltyCard />
            </SectionWrapper>
            
            {/* Stubs for other tools */}
            <SectionWrapper title={t('frankfurt.service.comms.title')} isFlagged={flags.frankfurt.sv.commsAuto}>
                <p className="text-gray-400">Templates for WhatsApp, Email, etc.</p>
            </SectionWrapper>

             <SectionWrapper title={t('frankfurt.service.checklists.title')} isFlagged={flags.frankfurt.sv.serviceChecklist}>
                <p className="text-gray-400">Checklists for welcome, drinks, aftercare.</p>
            </SectionWrapper>
            
            <SectionWrapper title={t('frankfurt.service.socialProof.title')} isFlagged={flags.frankfurt.sv.socialProof}>
                <p className="text-gray-400">Review links and prestige service portfolio.</p>
            </SectionWrapper>

            <SectionWrapper title={t('frankfurt.service.complaintSim.title')} isFlagged={flags.frankfurt.sv.complaintSim}>
                <p className="text-gray-400">Interactive role-plays with AI evaluation.</p>
            </SectionWrapper>

            <SectionWrapper title={t('frankfurt.service.vipClub.title')} isFlagged={flags.frankfurt.sv.vipClub}>
                <p className="text-gray-400">VIP club manager and luxury experience designer.</p>
            </SectionWrapper>
        </div>
    );
};

export default FrankfurtServiceModuleView;