import React, { useState } from 'react';
import { X, TrendingUp, TrendingDown } from 'lucide-react';
import '../styles/QuickroPanel.css';

const QuickroPanel = ({ isOpen, onClose, onStockClick }) => {
  // Mock stock data
  const stocks = [
    {
      id: 1,
      symbol: 'NIFTY50',
      name: 'NIFTY 50 Index',
      price: 24567.50,
      change: 156.75,
      changePercent: 0.64,
      volume: '125.5M',
      high: 24650.00,
      low: 24400.00,
      open: 24420.00,
      close: 24567.50,
    },
    {
      id: 2,
      symbol: 'INFY',
      name: 'Infosys Limited',
      price: 2847.65,
      change: -45.35,
      changePercent: -1.56,
      volume: '2.3M',
      high: 2950.00,
      low: 2840.00,
      open: 2895.00,
      close: 2847.65,
    },
    {
      id: 3,
      symbol: 'TCS',
      name: 'Tata Consultancy Services',
      price: 3645.90,
      change: 125.40,
      changePercent: 3.56,
      volume: '1.8M',
      high: 3650.00,
      low: 3520.00,
      open: 3520.50,
      close: 3645.90,
    },
    {
      id: 4,
      symbol: 'RELIANCE',
      name: 'Reliance Industries',
      price: 2785.30,
      change: -67.50,
      changePercent: -2.37,
      volume: '3.1M',
      high: 2900.00,
      low: 2780.00,
      open: 2852.80,
      close: 2785.30,
    },
    {
      id: 5,
      symbol: 'HDFC',
      name: 'HDFC Bank Limited',
      price: 1923.45,
      change: 87.25,
      changePercent: 4.75,
      volume: '4.2M',
      high: 1940.00,
      low: 1836.00,
      open: 1836.20,
      close: 1923.45,
    },
    {
      id: 6,
      symbol: 'ITC',
      name: 'ITC Limited',
      price: 456.80,
      change: -12.50,
      changePercent: -2.66,
      volume: '15.5M',
      high: 475.00,
      low: 455.00,
      open: 469.30,
      close: 456.80,
    },
  ];

  return (
    <div className={`quickro-panel ${isOpen ? 'open' : 'closed'}`}>
      <div className="quickro-header">
        <h2 className="quickro-title">All Quickro</h2>
        <button className="quickro-close-btn" onClick={onClose} title="Close">
          <X size={24} />
        </button>
      </div>

      <div className="quickro-list">
        {stocks.map(stock => (
          <div
            key={stock.id}
            className="stock-item"
            onClick={() => onStockClick(stock)}
          >
            <div className="stock-header">
              <div className="stock-info">
                <span className="stock-symbol">{stock.symbol}</span>
                <span className="stock-name">{stock.name}</span>
              </div>
              <div className={`stock-change ${stock.change >= 0 ? 'positive' : 'negative'}`}>
                {stock.change >= 0 ? (
                  <TrendingUp size={16} />
                ) : (
                  <TrendingDown size={16} />
                )}
              </div>
            </div>

            <div className="stock-details">
              <div className="detail-row">
                <span className="detail-label">₹{stock.price.toFixed(2)}</span>
                <span className={`detail-value ${stock.change >= 0 ? 'positive' : 'negative'}`}>
                  {stock.change >= 0 ? '+' : ''}{stock.changePercent.toFixed(2)}%
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default QuickroPanel;
