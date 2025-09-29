import React, { useState } from 'react';

const UseStateExample = () => {
  // Normal variable (does NOT trigger re-render)
  let normalCounter = 0;
  
  // useState variable (DOES trigger re-render)
  const [stateCounter, setStateCounter] = useState(0);

  // Functions to update normal variable
  const incrementNormal = () => {
    normalCounter = normalCounter + 1;
    console.log('Normal counter updated to:', normalCounter);
    // Notice: The component doesn't re-render, so the display won't update!
  };

  const decrementNormal = () => {
    normalCounter = normalCounter - 1;
    console.log('Normal counter updated to:', normalCounter);
  };

  // Functions to update useState variable
  const incrementState = () => {
    setStateCounter(stateCounter + 1);
    console.log('State counter will be updated to:', stateCounter + 1);
    // The component will re-render and the display will update!
  };

  const decrementState = () => {
    setStateCounter(stateCounter - 1);
    console.log('State counter will be updated to:', stateCounter - 1);
  };

  const resetBothCounters = () => {
    normalCounter = 0;
    setStateCounter(0);
    console.log('Both counters reset');
  };

  return (
    <div className="example-section">
      <h1>useState Example</h1>
      <p>This example shows the difference between normal variables and useState variables in React.</p>

      {/* Normal Variable Counter */}
      <div className="counter-section">
        <h3>Normal Variable Counter</h3>
        <div className="counter-display">Count: {normalCounter}</div>
        <button className="button" onClick={incrementNormal}>
          + Increment Normal
        </button>
        <button className="button" onClick={decrementNormal}>
          - Decrement Normal
        </button>
        
        <div className="explanation">
          <p><strong>Problem:</strong> When you click the buttons above, the normalCounter variable changes in memory, but the component doesn't re-render, so you won't see the updated value on the screen!</p>
          <p><strong>Check the console:</strong> You'll see the variable is actually changing, but the display stays at 0.</p>
        </div>
      </div>

      {/* useState Variable Counter */}
      <div className="counter-section">
        <h3>useState Variable Counter</h3>
        <div className="counter-display">Count: {stateCounter}</div>
        <button className="button success" onClick={incrementState}>
          + Increment State
        </button>
        <button className="button success" onClick={decrementState}>
          - Decrement State
        </button>

        <div className="explanation">
          <p><strong>Solution:</strong> When you click the buttons above, useState triggers a re-render of the component, so you can see the updated value on the screen!</p>
          <p><strong>This is why we use useState:</strong> It tells React that the component needs to update when this value changes.</p>
        </div>
      </div>

      {/* Reset Button */}
      <div style={{ textAlign: 'center', marginTop: '20px' }}>
        <button className="button danger" onClick={resetBothCounters}>
          Reset Both Counters
        </button>
      </div>

      {/* Key Learning Points */}
      <div className="message info">
        <strong>Key Learning Points:</strong>
        <ul>
          <li>Normal variables don't trigger component re-renders</li>
          <li>useState variables DO trigger re-renders when changed</li>
          <li>Always use useState for values that should update the UI</li>
          <li>Check your browser console to see the difference!</li>
        </ul>
      </div>

      {/* Instructions */}
      <div className="message warning">
        <strong>Try this:</strong>
        <ol>
          <li>Click the "Normal Variable" buttons first - notice nothing happens on screen</li>
          <li>Open your browser console (F12) to see the variable is actually changing</li>
          <li>Now click the "useState Variable" buttons - see how they update the display</li>
          <li>This demonstrates why React components need useState for dynamic values!</li>
        </ol>
      </div>
    </div>
  );
};

export default UseStateExample;