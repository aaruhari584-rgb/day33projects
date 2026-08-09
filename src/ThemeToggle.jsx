import React, { useState } from "react";

function ThemeToggle() {

  const [darkMode, setDarkMode] = useState(false);

  return (
    <div
      style={{
        minHeight: "300px",
        padding: "30px",
        backgroundColor: darkMode ? "#222" : "#fff",
        color: darkMode ? "#fff" : "#222"
      }}
    >

      <h2>Theme Toggle App</h2>

      {darkMode ? (
        <h3>Dark Mode</h3>
      ) : (
        <h3>Light Mode</h3>
      )}

      <button onClick={() => setDarkMode(!darkMode)}>
        {darkMode ? "Light Mode" : "Dark Mode"}
      </button>

    </div>
  );
}

export default ThemeToggle;