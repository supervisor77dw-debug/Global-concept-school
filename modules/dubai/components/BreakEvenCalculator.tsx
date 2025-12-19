
import React, { useState, useMemo } from 'react';
import { useLanguage } from '../../../contexts/LanguageContext';

const BreakEvenCalculator: React.FC = () => {
    const { t } = useLanguage();
    const [fixedCosts, setFixedCosts] = useState('');
    const [variableCosts, setVariableCosts] = useState('');
    const [price, setPrice] = useState('');

    const result = useMemo(() => {
        const fc = parseFloat(fixedCosts);
        const vc = parseFloat(variableCosts);
        const p = parseFloat(price);

        if (isNaN(fc) || isNaN(vc) || isNaN(p) || p <= vc) {
            return null;
        }
        
        const contributionMargin = p - vc;
        const servicesNeeded = Math.ceil(fc / contributionMargin);
        const revenueNeeded = servicesNeeded * p;

        return { servicesNeeded, revenueNeeded };
    }, [fixedCosts, variableCosts, price]);

    const InputField = ({ label, value, setValue }: { label: string; value: string; setValue: (val: string) => void }) => (
        <div>
            <label className="block text-sm font-medium text-gray-400 mb-1">{label}</label>
            <input
                type="number"
                value={value}
                onChange={(e) => setValue(e.target.value)}
                className="w-full bg-gray-900 border border-gray-700 rounded-lg p-2 text-white focus:ring-blue-500 focus:border-blue-500"
                placeholder="0"
            />
        </div>
    );

    return (
        <div className="bg-gray-800/50 border border-blue-400/10 rounded-lg p-6">
            <h3 className="text-lg font-bold text-white">{t('dubai.finance.breakEven.title')}</h3>
            <p className="text-sm text-gray-400 mb-6">{t('dubai.finance.breakEven.description')}</p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <InputField label={t('dubai.finance.breakEven.fixedCosts')} value={fixedCosts} setValue={setFixedCosts} />
                <InputField label={t('dubai.finance.breakEven.variableCosts')} value={variableCosts} setValue={setVariableCosts} />
                <InputField label={t('dubai.finance.breakEven.pricePerService')} value={price} setValue={setPrice} />
            </div>

            {result && (
                <div className="mt-6 p-4 bg-gray-900/50 rounded-lg text-center border-t-2 border-blue-500">
                    <h4 className="font-semibold text-white">{t('dubai.finance.breakEven.resultTitle')}</h4>
                    <div className="flex justify-around mt-2">
                        <div>
                            <p className="text-3xl font-bold text-blue-400">{result.servicesNeeded.toLocaleString()}</p>
                            <p className="text-sm text-gray-400">{t('dubai.finance.breakEven.resultServices')}</p>
                        </div>
                        <div>
                            <p className="text-3xl font-bold text-blue-400">{result.revenueNeeded.toLocaleString('de-DE', { style: 'currency', currency: 'EUR' })}</p>
                            <p className="text-sm text-gray-400">{t('dubai.finance.breakEven.resultRevenue')}</p>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default BreakEvenCalculator;
