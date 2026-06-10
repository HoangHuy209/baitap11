import { useState } from "react";
import "./App.css";

function App() {
  const [inputValue, setInputValue] = useState("");
  const [items, setItems] = useState([]);

  const handleInputChange = (event) => {
    setInputValue(event.target.value);
  };

  const handleAddItem = () => {
    if (inputValue.trim() === "") {
      alert("Please enter an item!");
      return;
    }

    setItems([...items, inputValue]);
    setInputValue("");
  };

  const handleDeleteItem = (deleteIndex) => {
    const newItems = items.filter((item, index) => index !== deleteIndex);
    setItems(newItems);
  };

  return (
    <div className="container">
      <div className="input-area">
        <input
          type="text"
          value={inputValue}
          onChange={handleInputChange}
        />

        <button onClick={handleAddItem}>Add List</button>
      </div>

      <h1>List of Items</h1>

      <div className="list-area">
        {items.map((item, index) => (
          <div className="item" key={index}>
            <span>{item}</span>

            <button
              className="delete-button"
              onClick={() => handleDeleteItem(index)}
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;