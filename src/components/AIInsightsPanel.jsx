import React from 'react';
import { X } from 'lucide-react';
import { aiInsights } from '../constants/insights';
import { useResizable } from '../hooks';
import '../styles/AIInsightsPanel.css';

const AIInsightsPanel = ({ isOpen, onClose }) => {
  const { width, startResize } = useResizable(400, 'ai-insights-panel-width');

  // Update CSS variable for dynamic AI Insights width
  const panelStyle = {
    width: `${width}px`,
    '--ai-insights-width': `${width}px`
  };

  return (
    <div 
      className={`ai-insights-panel ${isOpen ? 'open' : 'closed'}`}
      style={panelStyle}
    >
      <div className="ai-insights-header">
        <h2 className="ai-insights-title">AI Insights</h2>
        <button className="ai-insights-close-btn" onClick={onClose} title="Close">
          <X size={24} />
        </button>
      </div>
      
      {/* Resize Handle */}
      <div 
        className="resize-handle-left"
        onMouseDown={startResize}
        title="Drag to resize"
      />

      <div className="ai-insights-list">
        {aiInsights.map(insight => (
          <div key={insight.id} className="ai-insight-card">
            <div className="ai-insight-icon">{insight.icon}</div>
            <div className="ai-insight-content">
              <h4 className="ai-insight-title">{insight.title}</h4>
              <span className={`ai-insight-tag tag-${insight.tagColor}`}>{insight.tag}</span>
              <p className="ai-insight-text">{insight.text}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AIInsightsPanel;
