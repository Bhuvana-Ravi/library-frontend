import React, { useState } from "react";
import Login from "./Login";
import Books from "./Books";

function App() {
  const [token, setToken] = useState(localStorage.getItem("token"));

  const logout = () => {
    localStorage.removeItem("token");
    setToken(null);
  };

  return (
    <div>
      {!token ? (
        <Login setToken={setToken} />
      ) : (
        <div>
          <button onClick={logout}>Logout</button>
          <Books token={token} />
        </div>
      )}
    </div>
  );
}

export default App;
