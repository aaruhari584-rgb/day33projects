import React, { useState } from "react";

function LoginUI() {

  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <div>

      {isLoggedIn ? (

        <div>
          <h2>Dashboard</h2>

          <p>Welcome to Dashboard</p>

          <button onClick={() => setIsLoggedIn(false)}>
            Logout
          </button>
        </div>

      ) : (

        <div>
          <h2>Login Page</h2>

          <input
            type="text"
            placeholder="Enter Username"
          />

          <br /><br />

          <input
            type="password"
            placeholder="Enter Password"
          />

          <br /><br />

          <button onClick={() => setIsLoggedIn(true)}>
            Login
          </button>
        </div>

      )}

    </div>
  );
}

export default LoginUI;