import React, { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [message, setMessage] = useState("");
  const [lastKey, setLastKey] = useState("");

  useEffect(() => {
    const handleKeyDown = (e) => {
      let combo = "";

      if (e.ctrlKey && e.key.toLowerCase() === "s") {
        e.preventDefault();
        combo = "Ctrl + S";
        setMessage("Save Action Triggered");
      } else if (e.ctrlKey && e.key.toLowerCase() === "p") {
        e.preventDefault();
        combo = "Ctrl + P";
        setMessage("Print Action Triggered");
      } else if (e.shiftKey && e.key.toLowerCase() === "a") {
        combo = "Shift + A";
        setMessage("Shift + A Triggered");
      }

      if (combo) {
        setLastKey(combo);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <div className="container">
      <div className="card">
        <h2>Keyboard Shortcut Handler</h2>

        <p className="info">Try pressing:</p>
        <div className="shortcuts">
  <span>Ctrl + S</span>
  <span>Ctrl + P</span>
  <span>Shift + A</span>
</div>

       <div className="output">
  <p>
    <span className="label">Last Shortcut:</span>{" "}
    <span className="value">{lastKey || "None"}</span>
  </p>
  <p>
    <span className="label">Message:</span>{" "}
    <span className="value">{message || "No action yet"}</span>
  </p>
</div>
      </div>
    </div>
  );
}

export default App;