import React from 'react';
import UseStateExample from './UseStateExample';
import UseEffectExample from './UseEffectExample';

function App() {
  return (
    <div className="container">
      {/* File 1 - useState Example */}
      <UseStateExample />
      
      {/* File 2 - useEffect Example */}
      <UseEffectExample />
    </div>
  );
}

export default App;