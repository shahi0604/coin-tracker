import React from "react";

function Table({ data }) {
  return (
    <table>
      <thead>
        <tr>
          <th>Image</th>
          <th>Name</th>
          <th>Symbol</th>
          <th>Price ($)</th>
          <th>Volume</th>
          <th>Market Cap</th>
          <th>% Change</th>
        </tr>
      </thead>

      <tbody>
        {data.map((coin) => (
          <tr key={coin.id}>
            <td>
              <img src={coin.image} alt={coin.name} width="30" />
            </td>
            <td>{coin.name}</td>
            <td>{coin.symbol.toUpperCase()}</td>
            <td>${coin.current_price}</td>
            <td>{coin.total_volume}</td>
            <td>{coin.market_cap}</td>
            <td
              style={{
                color:
                  coin.price_change_percentage_24h > 0
                    ? "green"
                    : "red",
              }}
            >
              {coin.price_change_percentage_24h?.toFixed(2)}%
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default Table;