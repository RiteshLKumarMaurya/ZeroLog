import React, { useState } from 'react';
import '../styles/Dashboard.css';
import ChartModal from '../components/ChartModal';
import AIInsightsPanel from '../components/AIInsightsPanel';
import { DashboardStats, MarketOverview, ChartSection } from '../components/Dashboard';
import { marketData } from '../data/markets';
import { Sparkles } from 'lucide-react';

const Dashboard = ({ onAIInsightsPanelOpen }) => {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedMarket, setSelectedMarket] = useState(null);
  const [selectedMarketCard, setSelectedMarketCard] = useState(null);
  const [expandedInfo, setExpandedInfo] = useState(false);
  const [isAIInsightsOpen, setIsAIInsightsOpen] = useState(false);

  React.useEffect(() => {
    // Set first market card as selected by default
    if (!selectedMarketCard) {
      setSelectedMarketCard(marketData[0]);
    }
  }, []);

  const markets = marketData;

  const handleMarketClick = (market) => {
    setSelectedMarket(market);
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setTimeout(() => setSelectedMarket(null), 300);
  };

  const handleMarketCardClick = (market) => {
    setSelectedMarketCard(market);
    setExpandedInfo(false);
  };

  return (
    <div className="dashboard">
      {/* Top Stats Row */}
      <DashboardStats />

      {/* Main Content - Market Overview & Chart with AI Insights Sidebar */}
      <section className="main-content-row">
        <div className="market-section">
          <MarketOverview 
            markets={markets}
            selectedMarket={selectedMarketCard}
            onMarketClick={handleMarketCardClick}
          />

          <ChartSection 
            selectedMarket={selectedMarketCard}
            expandedInfo={expandedInfo}
            onExpandedInfoToggle={() => setExpandedInfo(!expandedInfo)}
          />
        </div>

        {/* AI Insights Panel - Inline with Market Overview */}
        <div className="market-insights-container">
          <button 
            className="ai-insights-trigger-btn"
            onClick={() => setIsAIInsightsOpen(!isAIInsightsOpen)}
            title={isAIInsightsOpen ? 'Close AI Insights' : 'Open AI Insights'}
          >
            <Sparkles size={18} />
            {isAIInsightsOpen && <span>Close</span>}
          </button>
          
          {isAIInsightsOpen && (
            <AIInsightsPanel
              isOpen={isAIInsightsOpen}
              onClose={() => setIsAIInsightsOpen(false)}
            />
          )}
        </div>
      </section>

      {/* Chart Modal */}
      <ChartModal 
        isOpen={modalOpen} 
        marketData={selectedMarket}
        onClose={handleCloseModal}
      />
    </div>
  );
};

export default Dashboard;
