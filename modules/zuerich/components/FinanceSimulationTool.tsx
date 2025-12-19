import React, { useState, useMemo } from 'react';
import type { ZurichSimulation } from '../types';
import { useLanguage } from '../../../contexts/LanguageContext';
import { useProgress } from '../../../contexts/ProgressContext';

type Scenario = ZurichSimulation['scenario'];

const FinanceSimulationTool: React.FC = () => {
    const { t } = useLanguage();
    const { getProgress, updateModuleProgress } = useProgress();
    
    const [scenario, setScenario] = useState<Scenario>('device');
    const [amount, setAmount] = useState('');
    const [duration, setDuration] = useState('');
    const [result, setResult] = useState<ZurichSimulation['result'] | null>(null);

    const handleSimulate = () => {
        const numAmount = parseFloat(amount);
        const numDuration = parseInt(duration, 10);
        if (isNaN(numAmount) || isNaN(numDuration) || numAmount <= 0 || numDuration <= 0) {
            setResult(null);
            return;
        }

        // Mock logic for simulation results
        let liquidityDelta = 0;
        let roiEstimate = 0;
        switch(scenario) {
            case 'device':
                liquidityDelta = -numAmount;
                roiEstimate = (numAmount * 0.25 * (numDuration / 12)) / numAmount * 100;
                break;
            case 'marketing':
                liquidityDelta = -numAmount;
                roiEstimate = (numAmount * 1.5 * (numDuration / 12)) / numAmount * 100;
                break;
            case 'hire':
                 liquidityDelta = -numAmount * numDuration;
                 roiEstimate = (numAmount * 2 * (numDuration / 12)) / (numAmount * numDuration) * 100;
                 break;
        }
        
        const newResult = { liquidityDelta: Math.round(liquidityDelta), roiEstimate: Math.round(roiEstimate) };
        setResult(newResult);
        
        const progress = getProgress('zuerich');
        if(progress.zuerichProgress) {
            const newSimulation: ZurichSimulation = {
                id: new Date().toISOString(),
                scenario,
                amount: numAmount,
                durationMonths: numDuration,
                result: newResult,
            };
            updateModuleProgress('zuerich', {
                zuerichProgress: {
                    ...progress.zuerichProgress,
                    simulations: [...progress.zuerichProgress.simulations, newSimulation]
                }
            });
        }
    };
    
    const scenarios: { id: Scenario; label: string }[] = [
        { id: 'device', label: t('zuerich.simulation.scenario.device')},
        { id: 'marketing', label: t('zuerich.simulation.scenario.marketing')},
        { id: 'hire', label: t('zuerich.simulation.scenario.hire')},
    ];

    return (
        <div className="bg-gray-800/50 border border-white/10 rounded-lg p-6">
            <div className="flex flex-wrap gap-2 mb-6">
                {scenarios.map(s => (
                    <button key={s.id} onClick={() => setScenario(s.id)} className={`px-4 py-2 text-sm font-semibold rounded-full ${scenario === s.id ? 'bg-amber-400 text-black' : 'bg-gray-700 text-gray-300 hover:bg-gray-600'}`}>
                        {s.label}
                    </button>
                ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                 <div>
                    <label className="block text-sm font-medium text-gray-400 mb-1">{t('zuerich.simulation.amount')}</label>
                    <input type="number" value={amount} onChange={e => setAmount(e.target.value)} placeholder="5000" className="w-full bg-gray-900 border border-gray-700 rounded-lg p-2 text-white" />
                </div>
                 <div>
                    <label className="block text-sm font-medium text-gray-400 mb-1">{t('zuerich.simulation.duration')}</label>
                    <input type="number" value={duration} onChange={e => setDuration(e.target.value)} placeholder="12" className="w-full bg-gray-900 border border-gray-700 rounded-lg p-2 text-white" />
                </div>
            </div>
            
            <button onClick={handleSimulate} className="w-full bg-amber-400 text-black font-bold py-3 px-4 rounded-lg hover:bg-amber-300">
                {t('zuerich.simulation.calculate')}
            </button>
            
            {result && (
                <div className="mt-6 p-4 bg-gray-900/50 rounded-lg text-center border-t-2 border-amber-400">
                    <h4 className="font-semibold text-white">{t('zuerich.simulation.result.title')}</h4>
                    <div className="flex justify-around mt-2">
                        <div>
                            <p className="text-2xl font-bold text-amber-300">{result.liquidityDelta.toLocaleString('de-DE', { style: 'currency', currency: 'EUR' })}</p>
                            <p className="text-sm text-gray-400">{t('zuerich.simulation.result.liquidityDelta')}</p>
                        </div>
                        <div>
                            <p className="text-2xl font-bold text-amber-300">{result.roiEstimate}%</p>
                            <p className="text-sm text-gray-400">{t('zuerich.simulation.result.roiEstimate')}</p>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default FinanceSimulationTool;