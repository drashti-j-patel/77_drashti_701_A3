import { useState } from 'react';

export default function LiveFilter() {
  const items = ['Apple', 'Banana', 'Orange', 'Mango', 'Pineapple'];
  const [query, setQuery] = useState('');

  const filtered = items.filter((item) =>
    item.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div>
      <h2>Live Data Filtering</h2>
      <input
        type="text"
        placeholder="Search fruits..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="form-control mb-2"
      />
      <ul className="list-group">
        {filtered.map((item, index) => (
          <li key={index} className="list-group-item">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
