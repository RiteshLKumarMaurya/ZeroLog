import React from 'react';
import '../../styles/Dashboard.css';

const MarketOverview = ({ markets, selectedMarket, onMarketClick }) => {
  return (
    <>
      <div className="section-header">
        <h2>Market Overview</h2>
        <button className="view-more">Market Open →</button>
      </div>

      <div className="market-grid">
        {markets.map((market) => (
          <div
            key={market.id}
            className="market-card"
            onClick={() => onMarketClick(market)}
          >
            <h4>{market.symbol}</h4>
            <p className="market-value">{market.value}</p>
            <span className="market-change positive">{market.change}</span>
          </div>
        ))}
      </div>
    </>
  );
};

export default MarketOverview;
