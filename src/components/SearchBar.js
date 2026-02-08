import React, { useState } from 'react';

function SearchBar({ onSearch }) {
    const [searchTerm, setSearchTerm] = useState('');

    const handleChange = (e) => {
        const value = e.target.value;
        setSearchTerm(value);
        onSearch(value);
    };

    return (
        <div className="search-bar">
            <input
                type="text"
                placeholder="Search cryptocurrencies..."
                value={searchTerm}
                onChange={handleChange}
                className="search-input"
            />   
        </div>
    );
}

export default SearchBar;