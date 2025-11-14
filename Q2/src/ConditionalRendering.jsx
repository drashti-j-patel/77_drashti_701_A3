import { useState } from 'react';

export default function ConditionalRendering() {
  const [loggedIn, setLoggedIn] = useState(false);

  return (
    <div>
      <h2>Conditional Rendering</h2>
      {loggedIn ? <p>Welcome, User!</p> : <p>Please log in.</p>}
      <button
        className="btn btn-primary"
        onClick={() => setLoggedIn(!loggedIn)}
      >
        {loggedIn ? 'Logout' : 'Login'}
      </button>
    </div>
  );
}
