import React from 'react';
import StatCard from '../StatCard';
import { TrendingUp, Target } from 'lucide-react';
import '../../styles/Dashboard.css';

const DashboardStats = () => {
  const stats = [
    {
      title: 'Portfolio Value',
      value: '₹2,45,000',
      change: 11.5,
      color: 'green'
    },
    {
      title: 'Today\'s P&L',
      value: '₹3,250',
      change: 1.3,
      color: 'blue',
      icon: TrendingUp
    },
    {
      title: 'Active Strategies',
      value: '8',
      change: 2,
      color: 'purple',
      icon: Target
    }
  ];

  return (
    <section className="stats-row">
      {stats.map((stat, idx) => (
        <StatCard
          key={idx}
          title={stat.title}
          value={stat.value}
          change={stat.change}
          color={stat.color}
          icon={stat.icon}
        />
      ))}
    </section>
  );
};

export default DashboardStats;
