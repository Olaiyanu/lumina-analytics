export interface UserGrowthData {
  month: string;
  users: number;
  active: number;
}

export interface SalesData {
  region: string;
  sales: number;
  target: number;
}

export interface TrafficSourceData {
  name: string;
  value: number;
  color: string;
}

export interface Transaction {
  id: string;
  user: {
    name: string;
    email: string;
    avatar: string;
  };
  status: 'Completed' | 'Pending' | 'Failed';
  amount: number;
  date: string;
  category: string;
}

export interface KPIMetric {
  label: string;
  value: string;
  change: string;
  changeType: 'increase' | 'decrease' | 'neutral';
  icon: React.ElementType;
}
