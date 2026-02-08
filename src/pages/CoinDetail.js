import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { fetchCoinDetail } from '../services/coinGeckoAPI';
import '../styles/CoinDetail.css';

function CoinDetail() {
  const { id } = useParams();
  const [coin, setCoin] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const getCoinDetail = async () => {
      try {
        setLoading(true);
        const data = await fetchCoinDetail(id);
        setCoin(data);
        setError(null);
      } catch (err) {
        setError('Failed to load coin details. Please try again later.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    getCoinDetail();
  }, [id]);

  if (loading) {
    return <div className="coin-detail loading">Loading coin details...</div>;
  }

  if (error) {
    return (
      <div className="coin-detail error">
        <p>{error}</p>
        <Link to="/" className="back-button">← Back to Home</Link>
      </div>
    );
  }

  if (!coin) {
    return <div className="coin-detail">Coin not found</div>;
  }

  const priceChange24h = coin.market_data?.price_change_percentage_24h || 0;
  const isPositive = priceChange24h > 0;

  return (
    <div className="coin-detail">
      <Link to="/" className="back-button">← Back to Home</Link>
      
      <div className="coin-detail-header">
        <img src={coin.image?.large} alt={coin.name} className="coin-detail-image" />
        <div className="coin-detail-info">
          <h1>{coin.name}</h1>
          <p className="coin-detail-symbol">{coin.symbol?.toUpperCase()}</p>
        </div>
      </div>

      <div className="coin-detail-price-section">
        <div className="current-price">
          <p className="price-label">Current Price</p>
          <p className="price-value">
            ${coin.market_data?.current_price?.usd?.toLocaleString()}
          </p>
          <p className={`price-change ${isPositive ? 'positive' : 'negative'}`}>
            {isPositive ? '▲' : '▼'} {Math.abs(priceChange24h).toFixed(2)}% (24h)
          </p>
        </div>
      </div>

      <div className="coin-detail-stats">
        <div className="stat-card">
          <p className="stat-label">Market Cap</p>
          <p className="stat-value">
            ${(coin.market_data?.market_cap?.usd / 1e9).toFixed(2)}B
          </p>
        </div>
        
        <div className="stat-card">
          <p className="stat-label">24h Volume</p>
          <p className="stat-value">
            ${(coin.market_data?.total_volume?.usd / 1e9).toFixed(2)}B
          </p>
        </div>
        
        <div className="stat-card">
          <p className="stat-label">Circulating Supply</p>
          <p className="stat-value">
            {coin.market_data?.circulating_supply?.toLocaleString()} {coin.symbol?.toUpperCase()}
          </p>
        </div>
        
        <div className="stat-card">
          <p className="stat-label">All-Time High</p>
          <p className="stat-value">
            ${coin.market_data?.ath?.usd?.toLocaleString()}
          </p>
        </div>
      </div>

      <div className="coin-description">
        <h2>About {coin.name}</h2>
        <div 
          dangerouslySetInnerHTML={{ __html: coin.description?.en }} 
          className="description-text"
        />
      </div>

      <div className="coin-links">
        <h2>Links</h2>
        <div className="links-grid">
          {coin.links?.homepage?.[0] && (
            <a href={coin.links.homepage[0]} target="_blank" rel="noopener noreferrer" className="link-button">
              🌐 Website
            </a>
          )}
          {coin.links?.blockchain_site?.[0] && (
            <a href={coin.links.blockchain_site[0]} target="_blank" rel="noopener noreferrer" className="link-button">
              🔗 Blockchain Explorer
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

export default CoinDetail;
