import React from 'react';
import type { CityModule } from '../../types';

const MailandQuizTab: React.FC<{ module: CityModule }> = ({ module }) => {
    // This could be implemented similarly to the default QuizTab,
    // but tailored to Milan's theme. For now, a placeholder.
    return (
        <div className="text-center p-8 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
            <h3 className="text-2xl font-bold mb-2 dark:text-gray-200">Milan Style Quiz</h3>
            <p className="text-gray-600 dark:text-gray-400">The final quiz for this module is coming soon. Sharpen your style knowledge!</p>
        </div>
    );
};

export default MailandQuizTab;
