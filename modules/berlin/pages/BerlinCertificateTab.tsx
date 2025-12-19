import React from 'react';
import type { CityModule } from '../../../types';
import { CertificateIcon } from '../Icons';

const BerlinCertificateTab: React.FC<{module: CityModule}> = ({ module }) => {
    return (
        <div className="text-center p-8 animate-fade-in">
            <CertificateIcon className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-white">Module Certificate</h2>
            <p className="text-gray-500 mt-2">Complete all bootcamp lessons to unlock your certificate.</p>
        </div>
    );
};

export default BerlinCertificateTab;
