import React, { useEffect, useState } from "react";
import Table from "./components/Tables";
import "./App.css";

function App() {
  const [coins, setCoins] = useState([]);
  const [search, setSearch] = useState("");

  const API_URL =
    "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=10&page=1&sparkline=false";

  // 🔹 USING .then()
  const fetchWithThen = () => {
    fetch(API_URL)
      .then((res) => res.json())
      .then((data) => setCoins(data))
      .catch((err) => console.log(err));
  };

  // 🔹 USING async/await
  const fetchWithAsync = async () => {
    try {
      const res = await fetch(API_URL);
      const data = await res.json();
      setCoins(data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchWithAsync(); // default call
  }, []);

  // 🔍 SEARCH
  const filteredCoins = coins.filter((coin) =>
    coin.name.toLowerCase().includes(search.toLowerCase())
  );

  // 🔽 SORT FUNCTIONS
  const sortByMarketCap = () => {
    const sorted = [...coins].sort(
      (a, b) => b.market_cap - a.market_cap
    );
    setCoins(sorted);
  };

  const sortByChange = () => {
    const sorted = [...coins].sort(
      (a, b) =>
        b.price_change_percentage_24h -
        a.price_change_percentage_24h
    );
    setCoins(sorted);
  };

  return (
    <div className="App">
      <h1>Coin Tracker</h1>

      <div className="controls">
        <input
          type="text"
          placeholder="Search coin..."
          onChange={(e) => setSearch(e.target.value)}
        />

        <button onClick={fetchWithThen}>Fetch (.then)</button>
        <button onClick={fetchWithAsync}>Fetch (async/await)</button>

        <button onClick={sortByMarketCap}>Sort by Market Cap</button>
        <button onClick={sortByChange}>Sort by % Change</button>
      </div>

      <Table data={filteredCoins} />
    </div>
  );
}

export default App;