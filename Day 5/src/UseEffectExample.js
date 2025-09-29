import React, { useState, useEffect } from 'react';

// Child component to demonstrate useEffect lifecycle
const LifecycleDemo = ({ message }) => {
  const [counter, setCounter] = useState(0);

  // MOUNT PHASE - Runs when component first loads
  useEffect(() => {
    console.log('🟢 MOUNT: Component has loaded for the first time!');
    
    // You can do initial setup here like:
    // - Fetch data from API
    // - Set up timers
    // - Subscribe to events
    
    return () => {
      // UNMOUNT PHASE - Cleanup when component is removed
      console.log('🔴 UNMOUNT: Component is being removed! Cleaning up...');
      
      // Cleanup tasks like:
      // - Clear timers
      // - Cancel API requests
      // - Remove event listeners
    };
  }, []); // Empty array means this runs only once (on mount)

  // UPDATE PHASE - Runs when 'message' prop changes
  useEffect(() => {
    console.log('🟡 UPDATE: Message prop changed to:', message);
    
    // This runs every time the 'message' prop changes
    // You can respond to specific prop or state changes here
  }, [message]); // This runs whenever 'message' changes

  // UPDATE PHASE - Runs when 'counter' state changes
  useEffect(() => {
    if (counter > 0) { // Only log after first increment to avoid initial log
      console.log('🟡 UPDATE: Counter state changed to:', counter);
    }
  }, [counter]); // This runs whenever 'counter' changes

  // UPDATE PHASE - Runs after every render (be careful with this!)
  useEffect(() => {
    console.log('🔵 EVERY RENDER: Component rendered with message:', message, 'and counter:', counter);
  }); // No dependency array means this runs after every render

  return (
    <div className="toggle-component">
      <h3>Lifecycle Demo Component</h3>
      <p><strong>Current Message:</strong> {message}</p>
      <p><strong>Internal Counter:</strong> {counter}</p>
      
      <button className="button" onClick={() => setCounter(counter + 1)}>
        Increment Counter (triggers UPDATE)
      </button>
      
      <div className="lifecycle-info">
        <p><strong>Check your browser console (F12) to see the lifecycle messages!</strong></p>
        <ul>
          <li>🟢 Green = Mount (component loads)</li>
          <li>🟡 Yellow = Update (state/props change)</li>
          <li>🔵 Blue = Every render</li>
          <li>🔴 Red = Unmount (component removed)</li>
        </ul>
      </div>
    </div>
  );
};

const UseEffectExample = () => {
  const [showComponent, setShowComponent] = useState(true);
  const [parentMessage, setParentMessage] = useState('Hello from parent!');
  const [messageCounter, setMessageCounter] = useState(1);

  const toggleComponent = () => {
    setShowComponent(!showComponent);
  };

  const changeMessage = () => {
    setMessageCounter(messageCounter + 1);
    setParentMessage(`Hello from parent! (Message #${messageCounter + 1})`);
  };

  return (
    <div className="example-section">
      <h1>useEffect Example</h1>
      <p>This example demonstrates the three lifecycle phases of useEffect in React components.</p>

      {/* Controls */}
      <div style={{ marginBottom: '20px' }}>
        <button 
          className={`button ${showComponent ? 'danger' : 'success'}`} 
          onClick={toggleComponent}
        >
          {showComponent ? 'Remove Component (UNMOUNT)' : 'Add Component (MOUNT)'}
        </button>
        
        {showComponent && (
          <button className="button" onClick={changeMessage}>
            Change Message (UPDATE)
          </button>
        )}
      </div>

      {/* Show/Hide the component */}
      {showComponent && <LifecycleDemo message={parentMessage} />}

      {/* Explanation */}
      <div className="explanation">
        <h2>Understanding useEffect Phases:</h2>
        
        <div className="console-message">
          <strong>MOUNT Phase (🟢):</strong>
          <p>useEffect(() =&gt; {}, []) - Empty dependency array</p>
          <p>Runs ONCE when component first loads</p>
          <p>Good for: Initial data fetching, setting up subscriptions</p>
        </div>

        <div className="console-message">
          <strong>UPDATE Phase (🟡):</strong>
          <p>useEffect(() =&gt; {}, [dependency]) - With specific dependencies</p>
          <p>Runs when the specified dependencies change</p>
          <p>Good for: Responding to prop/state changes, updating derived data</p>
        </div>

        <div className="console-message">
          <strong>UNMOUNT Phase (🔴):</strong>
          <p>return () =&gt; {} - Cleanup function inside useEffect</p>
          <p>Runs when component is about to be removed</p>
          <p>Good for: Cleaning up timers, canceling requests, removing listeners</p>
        </div>

        <div className="console-message">
          <strong>Every Render (🔵):</strong>
          <p>useEffect(() =&gt; {}) - No dependency array</p>
          <p>Runs after every single render (use carefully!)</p>
          <p>Good for: Debugging, but avoid for performance reasons</p>
        </div>
      </div>

      {/* Instructions */}
      <div className="message warning">
        <strong>Try this step by step:</strong>
        <ol>
          <li><strong>Open your browser console (F12)</strong> to see the lifecycle messages</li>
          <li>Click "Remove Component" to see the UNMOUNT phase (🔴)</li>
          <li>Click "Add Component" to see the MOUNT phase (🟢)</li>
          <li>Click "Change Message" to see the UPDATE phase (🟡)</li>
          <li>Click "Increment Counter" to see state UPDATE (🟡)</li>
          <li>Notice how the blue messages (🔵) appear with every action</li>
        </ol>
      </div>

      {/* Key Points */}
      <div className="message info">
        <strong>Key Learning Points:</strong>
        <ul>
          <li><strong>Mount:</strong> Component appears for the first time</li>
          <li><strong>Update:</strong> Component re-renders due to state/prop changes</li>
          <li><strong>Unmount:</strong> Component is removed from the page</li>
          <li><strong>Cleanup:</strong> Always cleanup resources to prevent memory leaks</li>
          <li><strong>Dependencies:</strong> Control when useEffect runs with the dependency array</li>
        </ul>
      </div>
    </div>
  );
};

export default UseEffectExample;