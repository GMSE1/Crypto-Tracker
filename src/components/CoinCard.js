import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/CoinCard.css';


function CoinCard({ coin }) {
  const priceChange = coin.price_change_percentage_24h;
  const isPositive = priceChange > 0;

  return (
    <Link to={`/coin/${coin.id}`} className="coin-card">
      <div className="coin-header">
        <img src={coin.image} alt={coin.name} className="coin-image" />
        <div className="coin-info">
          <h3 className="coin-name">{coin.name}</h3>
          <p className="coin-symbol">{coin.symbol.toUpperCase()}</p>
        </div>
      </div>
      
      <div className="coin-price">
        <p className="price">${coin.current_price.toLocaleString()}</p>
        <p className={`price-change ${isPositive ? 'positive' : 'negative'}`}>
          {isPositive ? '▲' : '▼'} {Math.abs(priceChange).toFixed(2)}%
        </p>
      </div>
      
      <div className="coin-details">
        <div className="detail">
          <span className="detail-label">Market Cap:</span>
          <span className="detail-value">${(coin.market_cap / 1e9).toFixed(2)}B</span>
        </div>
        <div className="detail">
          <span className="detail-label">24h Volume:</span>
          <span className="detail-value">${(coin.total_volume / 1e9).toFixed(2)}B</span>
        </div>
      </div>
    </Link>
  );
}

export default CoinCard;