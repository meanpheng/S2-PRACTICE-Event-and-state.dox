import React, { useState } from "react";

function App() {
  // Step 1: state hook
  const [isRaining, setIsRaining] = useState(false);

  function onSunClick() {
    // Step 2: set sunny
    setIsRaining(false);
  }

  function onRainClick() {
    // Step 2: set raining
    setIsRaining(true);
  }

  function getTitle() {
    if (isRaining) {
      return "Rain Time";
    } else {
      return "Sun Time";
    }
  }

  function getBackgroundColor() {
    if (isRaining) {
      return "rainy";
    } else {
      return "sunny";
    }
  }

  return (
    <main className={getBackgroundColor()}>
      <h1>{getTitle()}</h1>
      <button onClick={onSunClick}>Sunny Time</button>
      <button onClick={onRainClick}>Rain Time</button>
    </main>
  );
}

export default App;
