import React from 'react';
import CoinCard from './CoinCard';

function CoinList({ coins }) {
    if (coins.length === 0) {
        return <p className="no-results">No cryptocurrencies found.</p>;
    }

    return (
        <div className="coin-list">
            {coins.map(coin => (
                <CoinCard key={coin.id} coin={coin} />
            ))}
        </div>
    );
}

export default CoinList;