import React, { useState } from "react";
import "./App.css";

function App() {
  const [items, setItems] = useState([{ name: "", price: "", qty: "" }]);
  const [total, setTotal] = useState(0);

  const handleChange = (index, field, value) => {
    const newItems = [...items];
    newItems[index][field] = value;
    setItems(newItems);
  };

  const addItem = () => {
    setItems([...items, { name: "", price: "", qty: "" }]);
  };

  const removeItem = (index) => {
    const newItems = items.filter((_, i) => i !== index);
    setItems(newItems);
  };

  const calculateBill = () => {
    let sum = 0;
    items.forEach((item) => {
      const price = parseFloat(item.price) || 0;
      const qty = parseInt(item.qty) || 0;
      sum += price * qty;
    });
    setTotal(sum.toFixed(2));
  };

  return (
    <div className="app">
      <h1>🛒 Online Shopping Bill Calculator</h1>

      <table>
        <thead>
          <tr>
            <th>Item Name</th>
            <th>Price (₹)</th>
            <th>Quantity</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {items.map((item, i) => (
            <tr key={i}>
              <td>
                <input
                  type="text"
                  value={item.name}
                  onChange={(e) => handleChange(i, "name", e.target.value)}
                  placeholder="Enter item"
                />
              </td>
              <td>
                <input
                  type="number"
                  value={item.price}
                  onChange={(e) => handleChange(i, "price", e.target.value)}
                  placeholder="0"
                />
              </td>
              <td>
                <input
                  type="number"
                  value={item.qty}
                  onChange={(e) => handleChange(i, "qty", e.target.value)}
                  placeholder="0"
                />
              </td>
              <td>
                <button onClick={() => removeItem(i)}>❌</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="controls">
        <button onClick={addItem}>➕ Add Item</button>
        <button onClick={calculateBill}>💰 Generate Bill</button>
      </div>

      <h2>Total Bill: ₹{total}</h2>
    </div>
  );
}

export default App;
