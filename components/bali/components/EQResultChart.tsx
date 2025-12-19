
import React from 'react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts';

interface EQResultChartProps {
    data: Record<string, number>;
}

const EQResultChart: React.FC<EQResultChartProps> = ({ data }) => {
    const chartData = Object.keys(data).map(key => ({
        subject: key.replace('-', ' '),
        value: data[key],
        fullMark: 100,
    }));

    return (
        <ResponsiveContainer width="100%" height={400}>
            <RadarChart cx="50%" cy="50%" outerRadius="80%" data={chartData}>
                <PolarGrid />
                <PolarAngleAxis dataKey="subject" />
                <PolarRadiusAxis angle={30} domain={[0, 100]} />
                <Radar name="EQ Score" dataKey="value" stroke="#F59E0B" fill="#FBBF24" fillOpacity={0.6} />
            </RadarChart>
        </ResponsiveContainer>
    );
};

export default EQResultChart;
