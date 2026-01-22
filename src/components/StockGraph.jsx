import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import '../styles/StockGraph.css';

const StockGraph = ({ stock, isOpen, onClose }) => {
  const [chartData, setChartData] = useState([]);

  // Generate mock chart data
  useEffect(() => {
    if (stock) {
      const data = [];
      const basePrice = stock.open;
      const volatility = stock.price * 0.05;

      for (let i = 0; i < 20; i++) {
        const randomChange = (Math.random() - 0.5) * volatility;
        const price = basePrice + randomChange + (i * (stock.close - stock.open) / 20);
        data.push({
          time: `${10 + Math.floor(i * 1.5)}:${(i * 3) % 60}`,
          price: Math.max(stock.low, Math.min(stock.high, price)),
        });
      }
      setChartData(data);
    }
  }, [stock]);

  if (!isOpen || !stock) return null;

  // Find min and max prices for scaling
  const prices = chartData.map(d => d.price);
  const minPrice = Math.min(...prices);
  const maxPrice = Math.max(...prices);
  const priceRange = maxPrice - minPrice;

  // Generate simple SVG chart
  const width = 1000;
  const height = 500;
  const padding = 60;
  const chartWidth = width - 2 * padding;
  const chartHeight = height - 2 * padding;

  let pathD = '';
  chartData.forEach((data, index) => {
    const x = padding + (index / (chartData.length - 1)) * chartWidth;
    const y = height - padding - ((data.price - minPrice) / priceRange) * chartHeight;
    pathD += `${x},${y} `;
  });

  return (
    <div className={`stock-graph-overlay ${isOpen ? 'open' : 'closed'}`} onClick={onClose}>
      <div className="stock-graph-modal" onClick={e => e.stopPropagation()}>
        <div className="graph-header">
          <div className="graph-title-section">
            <h2 className="graph-title">{stock.symbol} - {stock.name}</h2>
            <p className="graph-subtitle">
              Price: ₹{stock.price.toFixed(2)} 
              <span className={`price-change ${stock.change >= 0 ? 'positive' : 'negative'}`}>
                {stock.change >= 0 ? '+' : ''}{stock.change.toFixed(2)} ({stock.changePercent.toFixed(2)}%)
              </span>
            </p>
          </div>
          <button className="graph-close-btn" onClick={onClose} title="Close">
            <X size={28} />
          </button>
        </div>

        <div className="graph-container">
          <svg className="chart-svg" viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="xMidYMid meet">
            {/* Grid lines */}
            {[0, 0.25, 0.5, 0.75, 1].map((i, idx) => (
              <line
                key={`grid-${idx}`}
                x1={padding}
                y1={height - padding - i * chartHeight}
                x2={width - padding}
                y2={height - padding - i * chartHeight}
                className="grid-line"
              />
            ))}

            {/* Y-axis labels */}
            {[0, 0.25, 0.5, 0.75, 1].map((i, idx) => (
              <text
                key={`label-${idx}`}
                x={padding - 10}
                y={height - padding - i * chartHeight}
                className="axis-label"
              >
                ₹{(minPrice + i * priceRange).toFixed(0)}
              </text>
            ))}

            {/* X-axis labels */}
            {chartData.map((data, idx) => (
              idx % 2 === 0 && (
                <text
                  key={`x-label-${idx}`}
                  x={padding + (idx / (chartData.length - 1)) * chartWidth}
                  y={height - padding + 25}
                  className="axis-label"
                >
                  {data.time}
                </text>
              )
            ))}

            {/* Chart line */}
            {chartData.length > 0 && (
              <>
                {/* Background area fill */}
                <defs>
                  <linearGradient id="chartGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#00d4ff" stopOpacity="0.4"/>
                    <stop offset="50%" stopColor="#00d4ff" stopOpacity="0.2"/>
                    <stop offset="100%" stopColor="#00d4ff" stopOpacity="0"/>
                  </linearGradient>
                  <filter id="glow">
                    <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
                    <feMerge>
                      <feMergeNode in="coloredBlur"/>
                      <feMergeNode in="SourceGraphic"/>
                    </feMerge>
                  </filter>
                </defs>
                <polyline
                  points={pathD}
                  className="chart-line"
                  fill="none"
                  filter="url(#glow)"
                />
                {/* Area under the line */}
                <path
                  d={`${pathD.split(' ').map((p, i) => (i === 0 ? `M${p}` : `L${p}`)).join(' ')} L ${width - padding} ${height - padding} L ${padding} ${height - padding} Z`}
                  fill="url(#chartGradient)"
                  opacity="0.3"
                />
              </>
            )}

            {/* Data points */}
            {chartData.map((data, index) => {
              const x = padding + (index / (chartData.length - 1)) * chartWidth;
              const y = height - padding - ((data.price - minPrice) / priceRange) * chartHeight;
              return (
                <g key={`point-group-${index}`}>
                  {/* Outer glow circle */}
                  <circle
                    cx={x}
                    cy={y}
                    r="7"
                    fill="none"
                    stroke="#00d4ff"
                    strokeWidth="1"
                    opacity="0.3"
                  />
                  {/* Main point */}
                  <circle
                    key={`point-${index}`}
                    cx={x}
                    cy={y}
                    r="5"
                    className="chart-point"
                    fill="#00d4ff"
                    stroke="#ffffff"
                    strokeWidth="2"
                  />
                </g>
              );
            })}
          </svg>
        </div>

        <div className="graph-stats">
          <div className="stat-box">
            <span className="stat-label">High:</span>
            <span className="stat-value">₹{stock.high.toFixed(2)}</span>
          </div>
          <div className="stat-box">
            <span className="stat-label">Low:</span>
            <span className="stat-value">₹{stock.low.toFixed(2)}</span>
          </div>
          <div className="stat-box">
            <span className="stat-label">Open:</span>
            <span className="stat-value">₹{stock.open.toFixed(2)}</span>
          </div>
          <div className="stat-box">
            <span className="stat-label">Close:</span>
            <span className="stat-value">₹{stock.close.toFixed(2)}</span>
          </div>
          <div className="stat-box">
            <span className="stat-label">Volume:</span>
            <span className="stat-value">{stock.volume}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StockGraph;
