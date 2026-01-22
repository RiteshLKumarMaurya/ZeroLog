import React from 'react';
import { ChevronDown } from 'lucide-react';
import '../../styles/Dashboard.css';

const ChartSection = ({ selectedMarket, expandedInfo, onExpandedInfoToggle }) => {
  return (
    <div className="chart-container">
      <div className="chart-header">
        <h3>{selectedMarket ? selectedMarket.name + ' (7 Days)' : 'Market Trend (7 Days)'}</h3>
        <span className="chart-period">1D | 1W | 1M | 3M | 1Y</span>
      </div>

      <div className="chart-placeholder">
        <svg width="100%" height="100%" viewBox="0 0 800 300" preserveAspectRatio="none">
          {/* Grid lines */}
          {[0, 0.25, 0.5, 0.75, 1].map((i, idx) => (
            <line
              key={`grid-${idx}`}
              x1="0"
              y1={300 - i * 300}
              x2="800"
              y2={300 - i * 300}
              stroke="#2a2a4e"
              strokeWidth="0.5"
              opacity="0.5"
            />
          ))}

          {selectedMarket ? (
            <>
              {/* Data line for selected market */}
              <polyline
                points={selectedMarket.data
                  .map((val, idx) => {
                    const x = (idx / (selectedMarket.data.length - 1)) * 800;
                    const maxVal = Math.max(...selectedMarket.data);
                    const minVal = Math.min(...selectedMarket.data);
                    const range = maxVal - minVal || 1;
                    const y = 300 - ((val - minVal) / range) * 280 - 10;
                    return `${x},${y}`;
                  })
                  .join(' ')}
                stroke="#00d4ff"
                strokeWidth="3"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* Gradient fill */}
              <path
                d={`M 0 ${300 - ((selectedMarket.data[0] - Math.min(...selectedMarket.data)) / (Math.max(...selectedMarket.data) - Math.min(...selectedMarket.data) || 1)) * 280 - 10} 
                    ${selectedMarket.data
                      .map((val, idx) => {
                        const x = (idx / (selectedMarket.data.length - 1)) * 800;
                        const maxVal = Math.max(...selectedMarket.data);
                        const minVal = Math.min(...selectedMarket.data);
                        const range = maxVal - minVal || 1;
                        const y = 300 - ((val - minVal) / range) * 280 - 10;
                        return `L ${x} ${y}`;
                      })
                      .join(' ')}
                    L 800 300 L 0 300 Z`}
                fill="url(#gradientMarket)"
                opacity="0.15"
              />
              {/* Data points */}
              {selectedMarket.data.map((val, idx) => {
                const x = (idx / (selectedMarket.data.length - 1)) * 800;
                const maxVal = Math.max(...selectedMarket.data);
                const minVal = Math.min(...selectedMarket.data);
                const range = maxVal - minVal || 1;
                const y = 300 - ((val - minVal) / range) * 280 - 10;
                return (
                  <circle
                    key={`point-${idx}`}
                    cx={x}
                    cy={y}
                    r="4"
                    fill="#00d4ff"
                    stroke="#0f0f1e"
                    strokeWidth="2"
                  />
                );
              })}
              <defs>
                <linearGradient id="gradientMarket" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#00d4ff" />
                  <stop offset="100%" stopColor="#00d4ff" stopOpacity="0" />
                </linearGradient>
              </defs>
            </>
          ) : (
            <>
              {/* Default wave chart */}
              <path
                d="M 0 150 Q 100 50 200 100 T 400 100 T 600 80 T 800 120"
                stroke="#00d4ff"
                strokeWidth="2"
                fill="none"
              />
              <path
                d="M 0 150 Q 100 50 200 100 T 400 100 T 600 80 T 800 120 L 800 300 L 0 300 Z"
                fill="url(#gradient)"
                opacity="0.1"
              />
              <defs>
                <linearGradient id="gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#00d4ff" />
                  <stop offset="100%" stopColor="#00d4ff" stopOpacity="0" />
                </linearGradient>
              </defs>
            </>
          )}
        </svg>
      </div>

      {/* Chart Info Section */}
      {selectedMarket && (
        <div className="chart-info">
          <div className="chart-info-header">
            <p className="chart-info-text">{selectedMarket.info}</p>
            <button
              className="more-info-btn"
              onClick={onExpandedInfoToggle}
              title={expandedInfo ? 'Show less' : 'Show more'}
            >
              {expandedInfo ? 'Less' : 'More'}
              <ChevronDown size={14} style={{ transform: expandedInfo ? 'rotate(180deg)' : 'rotate(0)', transition: 'transform 0.3s' }} />
            </button>
          </div>

          {expandedInfo && (
            <div className="expanded-details">
              {selectedMarket.details.map((detail, idx) => (
                <div key={idx} className="detail-item">{detail}</div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default ChartSection;
