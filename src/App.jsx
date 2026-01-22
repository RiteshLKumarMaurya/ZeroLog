import { useState } from 'react';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import AIInsightsPanel from './components/AIInsightsPanel';
import QuickroPanel from './components/QuickroPanel';
import StockGraph from './components/StockGraph';
import './styles/index.css';
import './App.css';

function App() {
  const [isQuickroOpen, setIsQuickroOpen] = useState(false);
  const [selectedStock, setSelectedStock] = useState(null);
  const [isGraphOpen, setIsGraphOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isAIInsightsPanelOpen, setIsAIInsightsPanelOpen] = useState(false);

  const handleQuickroClick = () => {
    setIsQuickroOpen(true);
  };

  const handleQuickroClose = () => {
    setIsQuickroOpen(false);
  };

  const handleStockClick = (stock) => {
    setSelectedStock(stock);
    setIsGraphOpen(true);
  };

  const handleGraphClose = () => {
    setIsGraphOpen(false);
  };

  const handleSidebarToggle = (isOpen) => {
    setIsSidebarOpen(isOpen);
  };

  return (
    <div className="app-container">
      <Sidebar onQuickroClick={handleQuickroClick} onSidebarToggle={handleSidebarToggle} />
      <div className={`main-content ${isSidebarOpen ? 'sidebar-open' : 'sidebar-closed'} ${isAIInsightsPanelOpen ? 'ai-insights-open' : 'ai-insights-closed'}`}>
        <QuickroPanel
          isOpen={isQuickroOpen}
          onClose={handleQuickroClose}
          onStockClick={handleStockClick}
        />
        <AIInsightsPanel
          isOpen={isAIInsightsPanelOpen}
          onClose={() => setIsAIInsightsPanelOpen(false)}
        />
        <StockGraph
          stock={selectedStock}
          isOpen={isGraphOpen}
          onClose={handleGraphClose}
        />
        <Navbar />
        <Dashboard onAIInsightsPanelOpen={setIsAIInsightsPanelOpen} />
      </div>
    </div>
  );
}

export default App;
