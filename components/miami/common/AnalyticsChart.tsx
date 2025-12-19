import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const data = [
  { name: 'Week 1', followers: 400, engagement: 2.4 },
  { name: 'Week 2', followers: 600, engagement: 3.1 },
  { name: 'Week 3', followers: 800, engagement: 4.0 },
  { name: 'Week 4', followers: 1200, engagement: 4.2 },
];

export const AnalyticsChart: React.FC = () => {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.1)" />
        <XAxis dataKey="name" stroke="#9ca3af" />
        <YAxis yAxisId="left" stroke="#9ca3af" />
        <YAxis yAxisId="right" orientation="right" stroke="#f472b6" />
        <Tooltip
          contentStyle={{
            backgroundColor: 'rgba(31, 41, 55, 0.8)',
            borderColor: 'rgba(244, 114, 182, 0.5)',
          }}
        />
        <Legend />
        <Line yAxisId="left" type="monotone" dataKey="followers" stroke="#8884d8" activeDot={{ r: 8 }} />
        <Line yAxisId="right" type="monotone" dataKey="engagement" stroke="#f472b6" />
      </LineChart>
    </ResponsiveContainer>
  );
};
