function ChildComponent({ children }) {
  return <div className="p-3 mb-2 bg-light border">{children}</div>;
}

export default function NestedComponents() {
  return (
    <div>
      <h2>Nested Components & Children</h2>
      <ChildComponent>
        <p>This is content inside child component.</p>
      </ChildComponent>
    </div>
  );
}
