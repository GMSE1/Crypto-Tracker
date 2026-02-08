import React, { useState, useEffect } from 'react';
import { fetchCoins } from '../services/coinGeckoAPI';
import CoinList from '../components/CoinList';
import SearchBar from '../components/SearchBar';
import '../styles/HomePage.css';

function HomePage() {
  const [coins, setCoins] = useState([]);
  const [filteredCoins, setFilteredCoins] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const getCoins = async () => {
      try {
        setLoading(true);
        const data = await fetchCoins(20);
        setCoins(data);
        setFilteredCoins(data);
        setError(null);
      } catch (err) {
        setError('Failed to load cryptocurrencies. Please try again later.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    getCoins();
  }, []);

  const handleSearch = (searchTerm) => {
    const filtered = coins.filter(coin =>
      coin.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      coin.symbol.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredCoins(filtered);
  };

  return (
    <div className="home-page">
      <h1>Top Cryptocurrencies</h1>
      
      <SearchBar onSearch={handleSearch} />

      {loading && <p className="loading">Loading coins...</p>}
      
      {error && <p className="error">{error}</p>}
      
      {!loading && !error && <CoinList coins={filteredCoins} />}
    </div>
  );
}

export default HomePage;
