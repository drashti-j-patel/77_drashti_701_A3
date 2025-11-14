export default function ItemList() {
  const fruits = ['Apple', 'Banana', 'Orange', 'Mango'];

  return (
    <div>
      <h2>List Example</h2>
      <ul className="list-group">
        {fruits.map((fruit, index) => (
          <li key={index} className="list-group-item">
            {fruit}
          </li>
        ))}
      </ul>
    </div>
  );
}
