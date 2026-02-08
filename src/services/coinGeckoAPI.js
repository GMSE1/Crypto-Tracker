const BASE_URL = 'https://api.coingecko.com/api/v3';

export const fetchCoins = async (limit = 50) => {
  const response = await fetch(
    `${BASE_URL}/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=${limit}&page=1&sparkline=false`
  );
  
  if (!response.ok) {
    throw new Error('Failed to fetch coins');
  }
  
  return await response.json();
};

export const fetchCoinDetail = async (id) => {
  const response = await fetch(
    `${BASE_URL}/coins/${id}?localization=false&tickers=false&community_data=false&developer_data=false`
  );
  
  if (!response.ok) {
    throw new Error('Failed to fetch coin details');
  }
  
  return await response.json();
};
