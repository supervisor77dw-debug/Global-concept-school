import React from 'react';

const ServicePlanGenerator: React.FC = () => {
    const steps = ["Begrüßung", "Anwendung", "Nachsorge", "Wiederbuchung"];

    return (
        <div className="space-y-3">
            {steps.map((step, index) => (
                 <details key={index} className="bg-gray-900/50 p-3 rounded-lg border border-gray-700 open:border-amber-300/50 transition-colors">
                    <summary className="cursor-pointer font-semibold text-gray-300 list-none flex justify-between items-center">
                        <span>Schritt {index + 1}: {step}</span>
                        <span className="text-xs text-gray-500">Details ▸</span>
                    </summary>
                    <div className="mt-3 pl-4 text-sm text-gray-400 border-l-2 border-gray-700">
                        <p>Checkliste und Notizen für '{step}' werden hier angezeigt.</p>
                        <p className="text-cyan-400 text-xs mt-2">[KI-Hint: Follow-up fehlt]</p>
                    </div>
                </details>
            ))}
        </div>
    );
};

export default ServicePlanGenerator;