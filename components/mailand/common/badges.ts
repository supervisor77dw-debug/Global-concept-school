import type { Badge } from '../../../types';
import { CameraIcon, SparklesIcon, CheckCircleIcon, AcademicCapIcon } from '../Icons';

const badges: Badge[] = [
    { id: 'first_look', title: 'First Look', icon: CameraIcon },
    { id: 'ai_feedback', title: 'AI Analyst', icon: SparklesIcon },
    { id: 'high_score_80', title: 'Style Pro (80+)', icon: CheckCircleIcon },
    { id: 'quiz_passed_milan', title: 'Milan Graduate', icon: AcademicCapIcon }
];

export const getBadges = (): Badge[] => badges;
