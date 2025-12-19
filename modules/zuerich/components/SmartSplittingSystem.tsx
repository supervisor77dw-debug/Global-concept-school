import React, { useState, useMemo } from 'react';
import type { ZurichAccountRule } from '../types';
import { useProgress } from '../../../contexts/ProgressContext';

const SmartSplittingSystem: React.FC = () => {
    const { getProgress, updateModuleProgress } = useProgress();
    const progress = getProgress('zuerich').zuerichProgress;

    const [rules, setRules] = useState<ZurichAccountRule[]>(
        progress?.accountRules.length ? progress.accountRules : [
            { id: '1', bucket: 'tax', percent: 19 },
            { id: '2', bucket: 'reserves', percent: 10 },
            { id: '3', bucket: 'invest', percent: 10 },
            { id: '4', bucket: 'ops', percent: 41 },
            { id: '5', bucket: 'private', percent: 20 },
        ]
    );

    const totalPercent = useMemo(() => rules.reduce((acc, rule) => acc + rule.percent, 0), [rules]);

    const handlePercentChange = (id: string, newPercent: number) => {
        setRules(currentRules =>
            currentRules.map(rule =>
                rule.id === id ? { ...rule, percent: Math.max(0, Math.min(100, newPercent)) } : rule
            )
        );
    };
    
    const handleSave = () => {
        if (totalPercent !== 100) {
            alert("Die Gesamtprozentzahl muss 100% betragen.");
            return;
        }
        if(progress) {
            updateModuleProgress('zuerich', { zuerichProgress: { ...progress, accountRules: rules } });
            alert("Regeln gespeichert!");
        }
    }

    const bucketLabels: Record<ZurichAccountRule['bucket'], string> = {
        tax: "Steuern",
        reserves: "Rücklagen",
        invest: "Investitionen",
        ops: "Betriebskosten",
        private: "Privatentnahme"
    };
    
    const bucketColors: Record<ZurichAccountRule['bucket'], string> = {
        tax: "bg-red-500",
        reserves: "bg-blue-500",
        invest: "bg-green-500",
        ops: "bg-gray-500",
        private: "bg-purple-500"
    };

    return (
        <div className="bg-gray-800/50 border border-white/10 rounded-lg p-6">
            <div className="mb-4">
                <div className="flex h-8 w-full bg-gray-700 rounded-full overflow-hidden">
                    {rules.map(rule => (
                        <div key={rule.id} className={`${bucketColors[rule.bucket]} transition-all duration-300`} style={{ width: `${rule.percent}%` }}></div>
                    ))}
                </div>
                <div className="mt-2 text-right font-bold text-lg ${totalPercent === 100 ? 'text-green-400' : 'text-red-400'}">
                    {totalPercent}%
                </div>
            </div>

            <div className="space-y-4">
                {rules.map(rule => (
                    <div key={rule.id} className="flex items-center space-x-4">
                        <div className="flex items-center w-1/3">
                            <span className={`w-3 h-3 rounded-full mr-3 ${bucketColors[rule.bucket]}`}></span>
                            <span className="text-gray-300">{bucketLabels[rule.bucket]}</span>
                        </div>
                        <input
                            type="range"
                            min="0"
                            max="100"
                            value={rule.percent}
                            onChange={e => handlePercentChange(rule.id, parseInt(e.target.value, 10))}
                            className="flex-grow accent-amber-400"
                        />
                        <input
                            type="number"
                            value={rule.percent}
                            onChange={e => handlePercentChange(rule.id, parseInt(e.target.value, 10))}
                            className="w-20 bg-gray-900 border border-gray-700 rounded-md p-2 text-center"
                        />
                    </div>
                ))}
            </div>
             <button onClick={handleSave} disabled={totalPercent !== 100} className="mt-6 w-full bg-amber-400 text-black font-bold py-2 px-4 rounded-lg hover:bg-amber-300 disabled:opacity-50 disabled:cursor-not-allowed">
                Speichern
            </button>
        </div>
    );
};

export default SmartSplittingSystem;