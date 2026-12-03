import { useState, useMemo, useCallback } from "react";
import clsx from "clsx";

const items = [
  "Apples",
  "Bananas",
  "Strawberries",
  "Blueberries",
  "Mangoes",
  "Pineapple",
  "Lettuce",
  "Broccoli",
  "Paper Towels",
  "Dish Soap",
];

function ShoppingList() {
  const [query, setQuery] = useState("");
  const [selectedItems, setSelectedItems] = useState([]);

  // useMemo(): cache the results of expensive computations
  const filteredItems = useMemo(() => {
    console.log("Filtering items...");
    return items.filter((item) =>
      item.toLowerCase().includes(query.toLowerCase())
    );
  }, [query]);

  const liItems = filteredItems.map((item) => {
    const isSelected = selectedItems.includes(item);
    return (
      <li key={item} className={clsx(isSelected && "selected-item")}>
        <label>
          <input type="checkbox" onChange={() => toggleSelect(item)} />
          {item}
        </label>
      </li>
    );
  });

  function handleInputChange(e) {
    setQuery(e.target.value);
  }

  // useCallback(): cache a function between re-renders
  // avoid recreating callback functions on every render
  const toggleSelect = useCallback((item) => {
    setSelectedItems((prevItems) =>
      prevItems.includes(item) ?
        prevItems.filter((i) => i !== item)
      : [...prevItems, item]
    );
  }, []);

  return (
    <div>
      <h1>Shopping List</h1>
      <form>
        <label htmlFor="search"></label>
        <input
          type="search"
          id="search"
          placeholder="Search..."
          aria-describedby="search-description"
          value={query}
          onChange={handleInputChange}
        />
        <p id="search-description">Type to filter the list below:</p>
      </form>
      <ul>{liItems}</ul>
    </div>
  );
}

export default ShoppingList;
