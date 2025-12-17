import React, { useEffect, useState, useRef } from 'react';
import { ArrowUpRight, ArrowDownRight, Minus } from 'lucide-react';
import { KPIMetric } from '../types';

interface StatCardProps {
  data: KPIMetric;
  isLoading?: boolean;
}

// Custom hook for counting up animation
const useCountUp = (endValueStr: string, duration: number = 1000) => {
  const [displayValue, setDisplayValue] = useState(endValueStr);
  const startValueRef = useRef<number>(0);
  const requestRef = useRef<number | null>(null);
  const startTimeRef = useRef<number | null>(null);
  const initialRenderRef = useRef(true);

  // Helper to parse numeric value from string
  const parseValue = (str: string) => {
    // Extract numbers, minus sign and decimal point
    const num = parseFloat(str.replace(/[^0-9.-]+/g, ""));
    return isNaN(num) ? 0 : num;
  };

  useEffect(() => {
    const endValue = parseValue(endValueStr);
    const startValue = initialRenderRef.current ? 0 : startValueRef.current;
    
    // Determine formatting based on the input string
    const isMoney = endValueStr.includes('$');
    const isPercent = endValueStr.includes('%');
    
    startTimeRef.current = performance.now();
    initialRenderRef.current = false;

    const animate = (time: number) => {
      const elapsed = time - (startTimeRef.current || time);
      const progress = Math.min(elapsed / duration, 1);
      
      // Ease out quart function for smooth slowing down at the end
      const ease = 1 - Math.pow(1 - progress, 4);
      
      const current = startValue + (endValue - startValue) * ease;
      
      let formatted = current.toLocaleString(undefined, {
        minimumFractionDigits: isMoney ? 2 : (isPercent ? 1 : 0),
        maximumFractionDigits: isMoney ? 2 : (isPercent ? 1 : 0)
      });
      
      if (isMoney) formatted = '$' + formatted;
      if (isPercent) formatted = formatted + '%';
      
      setDisplayValue(formatted);
      
      if (progress < 1) {
        requestRef.current = requestAnimationFrame(animate);
      } else {
        startValueRef.current = endValue;
        setDisplayValue(endValueStr); // Snap to exact string at end to avoid rounding errors
      }
    };

    requestRef.current = requestAnimationFrame(animate);

    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [endValueStr, duration]);

  return displayValue;
};

const StatCard: React.FC<StatCardProps> = ({ data, isLoading }) => {
  const { label, value, change, changeType, icon: Icon } = data;
  const animatedValue = useCountUp(value, 800);

  const getChangeColor = () => {
    switch (changeType) {
      case 'increase': return 'text-emerald-600 bg-emerald-50 dark:bg-emerald-900/20 dark:text-emerald-400';
      case 'decrease': return 'text-red-600 bg-red-50 dark:bg-red-900/20 dark:text-red-400';
      default: return 'text-gray-600 bg-gray-50 dark:bg-gray-700 dark:text-gray-300';
    }
  };

  const ChangeIcon = () => {
    switch (changeType) {
      case 'increase': return <ArrowUpRight className="w-3 h-3 ml-1" />;
      case 'decrease': return <ArrowDownRight className="w-3 h-3 ml-1" />;
      default: return <Minus className="w-3 h-3 ml-1" />;
    }
  };

  if (isLoading) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 p-6 h-[142px] animate-pulse">
        <div className="flex justify-between mb-4">
          <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/3"></div>
          <div className="h-9 w-9 bg-gray-200 dark:bg-gray-700 rounded-lg"></div>
        </div>
        <div className="flex items-end justify-between mt-6">
          <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-1/2"></div>
          <div className="h-5 bg-gray-200 dark:bg-gray-700 rounded w-1/4"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 p-6 hover:shadow-md transition-all duration-200 group">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">{label}</h3>
        <div className="p-2 bg-indigo-50 dark:bg-indigo-900/30 rounded-lg group-hover:scale-110 transition-transform">
          <Icon className="w-5 h-5 text-primary dark:text-indigo-400" />
        </div>
      </div>
      <div className="flex items-end justify-between">
        <h4 className="text-2xl font-bold text-gray-900 dark:text-white tracking-tight tabular-nums">{animatedValue}</h4>
        <div className={`flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getChangeColor()}`}>
          {change}
          <ChangeIcon />
        </div>
      </div>
    </div>
  );
};

export default StatCard;