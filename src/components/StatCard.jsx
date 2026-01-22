import React from 'react';
import '../styles/StatCard.css';
import { TrendingUp, TrendingDown } from 'lucide-react';

const StatCard = ({ title, value, change, icon: Icon, color = 'blue' }) => {
  const isPositive = change >= 0;

  return (
    <div className={`stat-card stat-card-${color}`}>
      <div className="stat-header">
        <h3 className="stat-title">{title}</h3>
        {Icon && <Icon size={20} className="stat-icon" />}
      </div>
      
      <div className="stat-value">{value}</div>
      
      <div className={`stat-change ${isPositive ? 'positive' : 'negative'}`}>
        {isPositive ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
        <span>{isPositive ? '+' : ''}{change}%</span>
      </div>
    </div>
  );
};

export default StatCard;
