import { useState } from "react";

export default function ItemList() {

    const [items, setItems] = useState([
        { id: 1, name: "Alya" },
        { id: 2, name: "Item 2" },
        { id: 3, name: "Item 3" },
        { id: 4, name: "Apple" },
      ]);

      const [addItem, setItemAdd] = useState("");
      const [showOnly, setShowOnly] = useState(false);

      const addItemToList = () => {
        const newItem = { id: items.length + 1, name: "Item" };
        setItems([...items, newItem]);
      };

        const removeItem = (id) => {
        setItems(items.filter((item) => item.id !== id));
        };

        const displayedItems = showOnly ? items.filter(item => item.name.startsWith("A")) : items;
    return (
        <div>
            <label>
                <input type="checkbox" checked={showOnly} onChange={(e) => setShowOnly(!showOnly)} />
                Show only items starting with "A"
            </label>

            <ul>
                {displayedItems.map((item) => (
                    <li key={item.id}>
                        {item.name} <button onClick={() => removeItem(item.id)}>Remove</button>

                    </li>
                ))}
            </ul>
            <input value={addItem} onChange={(event) => setItemAdd(event.target.value)} />
            <button onClick={addItemToList}>Add Item</button>
        </div>
    );
}