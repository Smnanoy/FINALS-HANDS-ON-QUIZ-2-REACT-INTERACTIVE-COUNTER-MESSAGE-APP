import { useState } from "react";
import "./index";

export default function App() {
  const [count, setCount] = useState(0);
  const [message, setMessage] = useState("");

  return (
    <div className="container">

      <h1 className="title">LOWisKEY</h1>

      <div className="counter-display">
        <span>{count}</span>
      </div>

      <div className="button-group">

        <button
          className="circle-btn"
          onClick={() => setCount(count - 1)}
        >
          −
        </button>

        <button
          className="reset-btn"
          onClick={() => setCount(0)}
        >
          RESET
        </button>

        <button
          className="circle-btn"
          onClick={() => setCount(count + 1)}
        >
          +
        </button>

      </div>

      {count >= 5 && (
        <p className="goal-text">Goal Reached!</p>
      )}

      <div className="message-container">

        <input
          type="text"
          placeholder="Type something here...."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="message-input"
        />

        <div className="message-display">
          {message || "Your message appears here...."}
        </div>

      </div>

    </div>
  );
}