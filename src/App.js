import React from 'react';
import Calculator from './Calculator';
import './Calculator.css';

function App() {
  return (
    <div className="app-shell">
      <header className="app-header">
        <span className="app-tag">EX.04</span>
        <h1>Simple Calculator</h1>
      </header>

      <main className="app-main">
        <Calculator />
      </main>

      <footer className="app-footer">
        <span>KUKKADAPU CHARAN TEJ</span>
        <span className="footer-sep">|</span>
        <span>212224040167</span>
      </footer>
    </div>
  );
}

export default App;
