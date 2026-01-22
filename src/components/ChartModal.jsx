import React, { useState, useEffect } from 'react';
import { X, Loader } from 'lucide-react';
import '../styles/ChartModal.css';

const ChartModal = ({ isOpen, marketData, onClose }) => {
  const [chartData, setChartData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (isOpen && marketData) {
      fetchChartData(marketData);
    }
  }, [isOpen, marketData]);

  const fetchChartData = async (market) => {
    setLoading(true);
    setError(null);
    try {
      // Replace with your actual API endpoint
      const apiEndpoint = `https://api.example.com/charts/${market.symbol}`;
      
      // For now, we'll simulate API call with mock data
      // Replace this with your actual API call
      const response = await simulateApiCall(market);
      setChartData(response);
    } catch (err) {
      setError('Failed to load chart data');
      console.error('API Error:', err);
    } finally {
      setLoading(false);
    }
  };

  const simulateApiCall = (market) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          symbol: market.symbol,
          name: market.name,
          currentPrice: market.value,
          change: market.change,
          high: parseFloat(market.value) + Math.random() * 100,
          low: parseFloat(market.value) - Math.random() * 100,
          open: parseFloat(market.value) - Math.random() * 50,
          close: parseFloat(market.value) + Math.random() * 50,
          volume: Math.floor(Math.random() * 1000000),
          chartUrl: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 200"%3E%3Cpath d="M0,150 Q100,50 200,100 T400,80" stroke="%2300d4ff" stroke-width="2" fill="none"/%3E%3C/svg%3E'
        });
      }, 500);
    });
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{marketData?.name} - {marketData?.symbol}</h2>
          <button className="close-btn" onClick={onClose}>
            <X size={24} />
          </button>
        </div>

        {loading && (
          <div className="modal-loading">
            <Loader className="spinner" size={40} />
            <p>Loading chart data...</p>
          </div>
        )}

        {error && (
          <div className="modal-error">
            <p>{error}</p>
            <p>Please check your API configuration</p>
          </div>
        )}

        {chartData && !loading && (
          <div className="modal-body">
            {/* Chart Section */}
            <div className="chart-section">
              <div className="chart-container">
                <svg width="100%" height="100%" viewBox="0 0 800 300" preserveAspectRatio="none">
                  {/* Grid Lines */}
                  {[...Array(5)].map((_, i) => (
                    <line
                      key={`h-${i}`}
                      x1="0"
                      y1={i * 75}
                      x2="800"
                      y2={i * 75}
                      stroke="#2a2a4e"
                      strokeWidth="1"
                      opacity="0.3"
                    />
                  ))}
                  {[...Array(5)].map((_, i) => (
                    <line
                      key={`v-${i}`}
                      x1={i * 200}
                      y1="0"
                      x2={i * 200}
                      y2="300"
                      stroke="#2a2a4e"
                      strokeWidth="1"
                      opacity="0.3"
                    />
                  ))}
                  
                  {/* Chart Line */}
                  <path
                    d="M 0 150 Q 100 50 200 100 T 400 100 T 600 80 T 800 120"
                    stroke="#00d4ff"
                    strokeWidth="3"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  
                  {/* Fill Area */}
                  <path
                    d="M 0 150 Q 100 50 200 100 T 400 100 T 600 80 T 800 120 L 800 300 L 0 300 Z"
                    fill="url(#gradient)"
                    opacity="0.1"
                  />
                  
                  {/* Gradient Definition */}
                  <defs>
                    <linearGradient id="gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#00d4ff" />
                      <stop offset="100%" stopColor="#00d4ff" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
              <div className="chart-legend">
                <span className="legend-item">1D</span>
                <span className="legend-item">1W</span>
                <span className="legend-item">1M</span>
                <span className="legend-item">3M</span>
                <span className="legend-item active">1Y</span>
              </div>
            </div>

            {/* Market Details */}
            <div className="details-section">
              <div className="details-grid">
                <div className="detail-item">
                  <label>Current Price</label>
                  <p className="detail-value">{chartData.currentPrice}</p>
                </div>
                <div className="detail-item">
                  <label>Change</label>
                  <p className="detail-value positive">{chartData.change}</p>
                </div>
                <div className="detail-item">
                  <label>High</label>
                  <p className="detail-value">₹{chartData.high.toFixed(2)}</p>
                </div>
                <div className="detail-item">
                  <label>Low</label>
                  <p className="detail-value">₹{chartData.low.toFixed(2)}</p>
                </div>
                <div className="detail-item">
                  <label>Open</label>
                  <p className="detail-value">₹{chartData.open.toFixed(2)}</p>
                </div>
                <div className="detail-item">
                  <label>Close</label>
                  <p className="detail-value">₹{chartData.close.toFixed(2)}</p>
                </div>
              </div>
            </div>

            {/* API Note */}
            <div className="api-note">
              <p>💡 <strong>API Setup:</strong> To use real data, update the API endpoint in ChartModal.jsx</p>
              <code>const apiEndpoint = `https://your-api.com/charts/${'symbol'}`;</code>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ChartModal;
