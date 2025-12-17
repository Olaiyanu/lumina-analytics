import { UserGrowthData, SalesData, TrafficSourceData, Transaction, KPIMetric } from './types';
import { Users, DollarSign, Activity, ShoppingCart } from 'lucide-react';

export const USER_GROWTH_DATA: UserGrowthData[] = [
  { month: 'Jan', users: 4000, active: 2400 },
  { month: 'Feb', users: 3000, active: 1398 },
  { month: 'Mar', users: 2000, active: 9800 },
  { month: 'Apr', users: 2780, active: 3908 },
  { month: 'May', users: 1890, active: 4800 },
  { month: 'Jun', users: 2390, active: 3800 },
  { month: 'Jul', users: 3490, active: 4300 },
];

export const SALES_BY_REGION: SalesData[] = [
  { region: 'North America', sales: 4000, target: 2400 },
  { region: 'Europe', sales: 3000, target: 1398 },
  { region: 'Asia', sales: 2000, target: 9800 },
  { region: 'South America', sales: 2780, target: 3908 },
];

export const TRAFFIC_SOURCES: TrafficSourceData[] = [
  { name: 'Direct', value: 400, color: '#4F46E5' }, // Indigo
  { name: 'Social', value: 300, color: '#10B981' }, // Emerald
  { name: 'Organic', value: 300, color: '#F59E0B' }, // Amber
  { name: 'Referral', value: 200, color: '#EF4444' }, // Red
];

export const RECENT_TRANSACTIONS: Transaction[] = [
  {
    id: '#12345',
    user: { name: 'Courtney Henry', email: 'courtney.henry@example.com', avatar: 'https://picsum.photos/32/32?random=1' },
    status: 'Completed',
    amount: 120.50,
    date: '2023-10-24',
    category: 'Subscription'
  },
  {
    id: '#12346',
    user: { name: 'Tom Cook', email: 'tom.cook@example.com', avatar: 'https://picsum.photos/32/32?random=2' },
    status: 'Pending',
    amount: 350.00,
    date: '2023-10-24',
    category: 'E-commerce'
  },
  {
    id: '#12347',
    user: { name: 'Whitney Francis', email: 'whitney.francis@example.com', avatar: 'https://picsum.photos/32/32?random=3' },
    status: 'Completed',
    amount: 85.20,
    date: '2023-10-23',
    category: 'Subscription'
  },
  {
    id: '#12348',
    user: { name: 'Leonard Krasner', email: 'leonard.krasner@example.com', avatar: 'https://picsum.photos/32/32?random=4' },
    status: 'Failed',
    amount: 24.00,
    date: '2023-10-23',
    category: 'Digital Goods'
  },
  {
    id: '#12349',
    user: { name: 'Floyd Miles', email: 'floyd.miles@example.com', avatar: 'https://picsum.photos/32/32?random=5' },
    status: 'Completed',
    amount: 890.00,
    date: '2023-10-22',
    category: 'E-commerce'
  },
  {
    id: '#12350',
    user: { name: 'Emily Selman', email: 'emily.selman@example.com', avatar: 'https://picsum.photos/32/32?random=6' },
    status: 'Completed',
    amount: 45.00,
    date: '2023-10-21',
    category: 'Subscription'
  },
];

export const KPI_METRICS: KPIMetric[] = [
  {
    label: 'Total Revenue',
    value: '$45,231.89',
    change: '+20.1%',
    changeType: 'increase',
    icon: DollarSign
  },
  {
    label: 'Active Users',
    value: '2,338',
    change: '+15.2%',
    changeType: 'increase',
    icon: Users
  },
  {
    label: 'New Sessions',
    value: '12,234',
    change: '-4.5%',
    changeType: 'decrease',
    icon: Activity
  },
  {
    label: 'Conversion Rate',
    value: '2.4%',
    change: '+1.2%',
    changeType: 'increase',
    icon: ShoppingCart
  }
];
