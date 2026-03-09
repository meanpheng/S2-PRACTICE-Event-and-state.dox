import React, { useState } from "react";

function App() {
  // State to keep the text entered
  const [text, setText] = useState("");

  // Function to handle key press and update state
  function handleKeyPress(event) {
    setText(event.target.value);
  }

  return (
    <main>
      <h1>Upper Case Converter</h1>

      <label>Enter any text !</label>
      <input type="text" onKeyUp={handleKeyPress} />

      <p>
        <label>Here is the text in upper case</label>

        {/* Display text in upper case */}
        <input value={text.toUpperCase()} disabled />
      </p>
    </main>
  );
}

export default App;
