import React, { useState } from "react";

function App() {
  // States
  const [a, setA] = useState("");
  const [b, setB] = useState("");
  const [result, setResult] = useState("");
  const [isError, setIsError] = useState(false);

  // Handle key pressed for A
  function onA(event) {
    setA(event.target.value);
  }

  // Handle key pressed for B
  function onB(event) {
    setB(event.target.value);
  }

  // Compute button
  function compute() {
    if (isNaN(a) || isNaN(b) || a === "" || b === "") {
      setResult("Error: enter numbers");
      setIsError(true);
    } else {
      const sum = Number(a) + Number(b);
      setResult(sum);
      setIsError(false);
    }
  }

  return (
    <main>
      <h1>Calculator</h1>

      <label>A =</label>
      <input onKeyUp={onA} />

      <label>B =</label>
      <input onKeyUp={onB} />

      <label>A + B =</label>

      {/* Display result or error */}
      <input
        value={result}
        disabled
        style={{ color: isError ? "red" : "black" }}
      />

      <button onClick={compute}>Compute</button>
    </main>
  );
}

export default App;
