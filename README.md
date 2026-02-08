# 🚀 CryptoTracker

A real-time cryptocurrency tracking application built with React and the CoinGecko API. Track live prices, search for coins, and view detailed market statistics with a sleek, futuristic interface.

![CryptoTracker](https://img.shields.io/badge/React-18.x-61DAFB?style=for-the-badge&logo=react)
![API](https://img.shields.io/badge/API-CoinGecko-06B6D4?style=for-the-badge)

---

## 📋 Description

CryptoTracker provides users with up-to-date cryptocurrency market data in an intuitive, visually appealing interface. Users can:
- Browse the top 50 cryptocurrencies by market cap
- Search for specific coins by name or symbol
- View detailed information including price, market cap, volume, and historical data
- See real-time price changes with visual indicators (green for gains, red for losses)

---

## 🎯 User Goal

**As a crypto enthusiast or investor**, I want to quickly check current cryptocurrency prices and trends so that I can make informed decisions about my portfolio.

---

## ✨ Features

- **Real-time Data**: Live cryptocurrency prices from CoinGecko API
- **Search Functionality**: Filter coins by name or symbol
- **Detailed Coin Pages**: View comprehensive stats including:
  - Current price and 24h change
  - Market cap and trading volume
  - Circulating supply
  - All-time high
  - Coin description and links
- **Responsive Design**: Works on desktop, tablet, and mobile
- **Futuristic UI**: Midnight blue theme with glass-morphism effects

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
```bash
   git clone git@github.com:GMSE1/Crypto-Tracker.git
   cd Crypto-Tracker
```

2. **Install dependencies**
```bash
   npm install
```

3. **Start the development server**
```bash
   npm start
```

4. **Open your browser**
   - Navigate to `http://localhost:3000`

---

## 🔌 API Information

### CoinGecko API
- **Base URL**: `https://api.coingecko.com/api/v3`
- **Authentication**: None required (free tier)
- **Rate Limit**: 50 calls/minute

### Endpoints Used

#### 1. Get Market Data
```
GET /coins/markets?vs_currency=usd&order=market_cap_desc&per_page=50&page=1&sparkline=false
```
**Purpose**: Fetch list of top cryptocurrencies with current prices

**Response**: Array of coin objects with:
- `id`, `name`, `symbol`
- `current_price`, `market_cap`, `total_volume`
- `price_change_percentage_24h`
- `image` (logo URL)

#### 2. Get Coin Details
```
GET /coins/{id}?localization=false&tickers=false&community_data=false&developer_data=false
```
**Purpose**: Fetch detailed information about a specific cryptocurrency

**Response**: Detailed coin object with:
- Market data (price, volume, supply, ATH)
- Description
- Links (website, blockchain explorer)

---

## 🛠️ Technologies Used

- **React** (18.x) - Frontend framework
- **React Router** (6.x) - Client-side routing
- **CoinGecko API** - Cryptocurrency data
- **CSS3** - Custom styling with glass-morphism effects
- **JavaScript ES6+** - Modern JavaScript features

---

## 📁 Project Structure
```
crypto-tracker/
├── public/
├── src/
│   ├── components/
│   │   ├── Navbar.js          # Navigation bar
│   │   ├── Footer.js          # Footer component
│   │   ├── SearchBar.js       # Search input
│   │   ├── CoinList.js        # Grid of coins
│   │   └── CoinCard.js        # Individual coin card
│   ├── pages/
│   │   ├── HomePage.js        # Main listing page
│   │   └── CoinDetail.js      # Detailed coin page
│   ├── services/
│   │   └── coinGeckoAPI.js    # API service functions
│   ├── styles/
│   │   ├── Navbar.css
│   │   ├── HomePage.css
│   │   ├── CoinCard.css
│   │   └── CoinDetail.css
│   ├── App.js                 # Root component with routing
│   └── index.js               # Entry point
├── package.json
└── README.md
```

---

## 🎨 Design Choices

### Color Palette
- **Midnight Blue** (#0F172A, #1E293B) - Sophisticated, tech-focused background
- **Cyber Cyan** (#06B6D4) - Electric accents, represents blockchain energy
- **Pure White** (#FFFFFF) - Clean contrast, logo visibility
- **Neon Green/Red** - Price change indicators

### UI/UX Decisions
- **Glass-morphism cards**: Modern, futuristic aesthetic
- **Glow effects**: Emphasize interactivity and tech theme
- **Real-time indicators**: Immediate visual feedback for price changes
- **Clean typography**: Easy readability for numbers and data

---

## 🐛 Known Issues & Challenges

### Challenges Overcome
1. **API Rate Limiting**: Implemented efficient caching by storing fetched data in state to minimize API calls
2. **Async Data Handling**: Used proper loading and error states to prevent UI flickering
3. **Search Performance**: Implemented client-side filtering for instant results
4. **Responsive Design**: Ensured cards adapt gracefully to different screen sizes

### Known Issues
- **No persistent data**: App refreshes lose search/scroll position (could be solved with local storage)
- **Limited to top 50 coins**: Could implement pagination for more coins
- **No price alerts**: Future feature to notify users of price changes

### Future Enhancements
- [ ] Add favorites/watchlist with localStorage
- [ ] Implement price charts with historical data
- [ ] Add currency conversion (EUR, GBP, etc.)
- [ ] Include news integration
- [ ] Add portfolio tracking

---

## 📸 Screenshots

### Homepage
*Grid view of top cryptocurrencies with search functionality*

### Coin Detail Page
*Comprehensive statistics and information about a specific coin*

---

## 🤝 Contributing

This is a student project for Flatiron School. Feedback and suggestions are welcome!

---

## 👨‍💻 Author

**Gregory Marshall**
- GitHub: [@GMSE1](https://github.com/GMSE1)
- Flatiron School Software Engineering Student
- Project 1: React Application with External API Integration

---

## 📜 License

This project is part of the Flatiron School curriculum and is intended for educational purposes.

---

## 🙏 Acknowledgments

- **CoinGecko** for providing free cryptocurrency data
- **Flatiron School** for the project guidance
- **React Community** for excellent documentation

---

## 📚 Resources

- [CoinGecko API Documentation](https://www.coingecko.com/en/api/documentation)
- [React Documentation](https://react.dev/)
- [React Router Documentation](https://reactrouter.com/)
- [Project Repository](https://github.com/GMSE1/Crypto-Tracker)

---

**Built with 🚀 by Gregory Marshall | © 2026 CryptoTracker**
