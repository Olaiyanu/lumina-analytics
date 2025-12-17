import React, { useState } from 'react';
import {
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts';
import { UserGrowthData, SalesData, TrafficSourceData } from '../types';

interface ChartProps {
  isDarkMode: boolean;
  isLoading?: boolean;
}

// Skeleton Loader Component
const ChartSkeleton: React.FC = () => (
  <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 h-[400px] animate-pulse">
    <div className="mb-6">
      <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-1/3 mb-2"></div>
      <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/4"></div>
    </div>
    <div className="flex items-end space-x-4 h-[75%] px-4 pb-4">
      <div className="w-full bg-gray-100 dark:bg-gray-700/50 rounded-lg h-full flex items-end justify-around p-4">
        {[...Array(7)].map((_, i) => (
          <div 
            key={i} 
            className="w-8 bg-gray-200 dark:bg-gray-600 rounded-t"
            style={{ height: `${Math.random() * 60 + 20}%` }}
          ></div>
        ))}
      </div>
    </div>
  </div>
);

// Custom Tooltip for Recharts with Dark Mode
const CustomTooltip = ({ active, payload, label, isDarkMode }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className={`
        p-3 border shadow-lg rounded-lg text-sm backdrop-blur-sm
        ${isDarkMode ? 'bg-gray-800/90 border-gray-700 text-white' : 'bg-white/95 border-gray-100 text-gray-900'}
      `}>
        <p className="font-semibold mb-1">{label}</p>
        {payload.map((entry: any, index: number) => (
          <p key={index} style={{ color: entry.color }} className="font-medium">
            {entry.name}: {entry.value.toLocaleString()}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

// --- Growth Line Chart ---
interface GrowthChartProps extends ChartProps {
  data: UserGrowthData[];
}

export const GrowthLineChart: React.FC<GrowthChartProps> = ({ data, isDarkMode, isLoading }) => {
  const [focusData, setFocusData] = useState<string | null>(null);

  const handleDotClick = (data: any) => {
    setFocusData(data.month === focusData ? null : data.month);
  };

  if (isLoading) return <ChartSkeleton />;

  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 h-[400px] transition-colors duration-200">
      <div className="mb-6 flex justify-between items-start">
        <div>
          <h3 className="text-lg font-bold text-gray-900 dark:text-white">User Growth Trend</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">Active vs Total Users over time {focusData ? `(${focusData})` : ''}</p>
        </div>
      </div>
      <ResponsiveContainer width="100%" height="85%">
        <LineChart data={data} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={isDarkMode ? '#374151' : '#E5E7EB'} />
          <XAxis 
            dataKey="month" 
            axisLine={false} 
            tickLine={false} 
            tick={{ fill: isDarkMode ? '#9CA3AF' : '#6B7280', fontSize: 12 }} 
            dy={10}
          />
          <YAxis 
            axisLine={false} 
            tickLine={false} 
            tick={{ fill: isDarkMode ? '#9CA3AF' : '#6B7280', fontSize: 12 }} 
          />
          <Tooltip 
            content={<CustomTooltip isDarkMode={isDarkMode} />} 
            cursor={{ stroke: '#6366F1', strokeWidth: 1, strokeDasharray: '3 3' }} 
          />
          <Legend wrapperStyle={{ paddingTop: '20px' }} />
          <Line 
            type="monotone" 
            dataKey="users" 
            name="Total Users" 
            stroke="#4F46E5" 
            strokeWidth={3} 
            dot={{ r: 4, strokeWidth: 2, fill: isDarkMode ? '#1F2937' : '#fff' }} 
            activeDot={{ r: 6, strokeWidth: 0, onClick: (_, payload) => handleDotClick(payload.payload) }}
            animationDuration={1500}
          />
          <Line 
            type="monotone" 
            dataKey="active" 
            name="Active Users" 
            stroke="#10B981" 
            strokeWidth={3} 
            dot={{ r: 4, strokeWidth: 2, fill: isDarkMode ? '#1F2937' : '#fff' }} 
            activeDot={{ r: 6, strokeWidth: 0 }}
            animationDuration={1500}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

// --- Sales Bar Chart ---
interface SalesChartProps extends ChartProps {
  data: SalesData[];
}

export const SalesBarChart: React.FC<SalesChartProps> = ({ data, isDarkMode, isLoading }) => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  if (isLoading) return <ChartSkeleton />;

  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 h-[400px] transition-colors duration-200">
      <div className="mb-6">
        <h3 className="text-lg font-bold text-gray-900 dark:text-white">Sales by Region</h3>
        <p className="text-sm text-gray-500 dark:text-gray-400">Actual sales vs Targets</p>
      </div>
      <ResponsiveContainer width="100%" height="85%">
        <BarChart data={data} barSize={20}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={isDarkMode ? '#374151' : '#E5E7EB'} />
          <XAxis 
            dataKey="region" 
            axisLine={false} 
            tickLine={false} 
            tick={{ fill: isDarkMode ? '#9CA3AF' : '#6B7280', fontSize: 12 }}
            dy={10} 
          />
          <YAxis 
            axisLine={false} 
            tickLine={false} 
            tick={{ fill: isDarkMode ? '#9CA3AF' : '#6B7280', fontSize: 12 }} 
          />
          <Tooltip content={<CustomTooltip isDarkMode={isDarkMode} />} cursor={{ fill: isDarkMode ? '#374151' : '#F3F4F6' }} />
          <Legend wrapperStyle={{ paddingTop: '20px' }} />
          <Bar 
            dataKey="sales" 
            name="Sales" 
            fill="#4F46E5" 
            radius={[4, 4, 0, 0]}
            onClick={(data, index) => setActiveIndex(index)}
            animationDuration={1500}
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={index === activeIndex ? '#10B981' : '#4F46E5'} />
            ))}
          </Bar>
          <Bar 
            dataKey="target" 
            name="Target" 
            fill={isDarkMode ? '#4B5563' : '#E5E7EB'} 
            radius={[4, 4, 0, 0]} 
            animationDuration={1500}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

// --- Traffic Pie Chart ---
interface TrafficChartProps extends ChartProps {
  data: TrafficSourceData[];
}

export const TrafficPieChart: React.FC<TrafficChartProps> = ({ data, isDarkMode, isLoading }) => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  if (isLoading) return <ChartSkeleton />;

  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 h-[400px] transition-colors duration-200">
      <div className="mb-6">
        <h3 className="text-lg font-bold text-gray-900 dark:text-white">Traffic Sources</h3>
        <p className="text-sm text-gray-500 dark:text-gray-400">Distribution by channel</p>
      </div>
      <ResponsiveContainer width="100%" height="85%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={100}
            paddingAngle={5}
            dataKey="value"
            onMouseEnter={(_, index) => setActiveIndex(index)}
            onMouseLeave={() => setActiveIndex(null)}
            animationDuration={1500}
          >
            {data.map((entry, index) => (
              <Cell 
                key={`cell-${index}`} 
                fill={entry.color} 
                strokeWidth={0}
                opacity={activeIndex === null || activeIndex === index ? 1 : 0.6}
              />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip isDarkMode={isDarkMode} />} />
          <Legend 
            layout="vertical" 
            verticalAlign="middle" 
            align="right"
            iconType="circle"
            formatter={(value) => (
              <span className="text-gray-600 dark:text-gray-300 font-medium ml-2">{value}</span>
            )}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};