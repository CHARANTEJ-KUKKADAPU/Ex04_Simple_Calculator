# Ex04 Simple Calculator - React Project
## Date: 14-03-2026
## Name : KUKKADAPU CHARAN TEJ
## Reg No : 212224040167

## AIM
To develop a Simple Calculator using React.js with a clean, minimalistic, and responsive design, ensuring a smooth user experience across different screen sizes.

## ALGORITHM
### STEP 1
Create a React App project directory and initialize dependencies (`react`, `react-dom`, `vite`, `@vitejs/plugin-react`).

### STEP 2
Open a terminal and run:
- `npm install`
- `npm start`

### STEP 3
Inside the `src/` folder, create a new file `Calculator.js` and define the calculator state (`expression`, `history`) and arithmetic evaluation logic.

### STEP 4
Plan the UI: Display screen (expression history and current value), number buttons (`0`–`9`), operators (`+`, `−`, `×`, `÷`), percentage (`%`), backspace (`⌫`), clear (`C`), decimal (`.`), and equal (`=`).

### STEP 5
Create a new file `Calculator.css` in `src/` and add minimalistic styling with responsive grid layout and neutral color palette.

### STEP 6
Open `src/App.js` and render the header, `Calculator` component, and footer containing Name and Register Number (`KUKKADAPU CHARAN TEJ | 212224040167`).

### STEP 7
Start the development server:
```bash
npm start
```

### STEP 8
Open the local development URL in the browser.

### STEP 9
Test the calculator by entering numbers, decimal values, and arithmetic operations using either mouse clicks or keyboard shortcuts.

### STEP 10
Verify edge cases such as operator replacement, repeated decimal prevention, and division by zero handling.

### STEP 11
Run `npm run build` to verify the production bundle compiles cleanly.

### STEP 12
Initialize Git and commit the project files to the repository.

## PROGRAM

### `index.html`
```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Ex04 - Simple Calculator</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/index.js"></script>
  </body>
</html>
```

### `src/index.js`
```javascript
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
```

### `src/App.js`
```javascript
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
```

### `src/Calculator.js`
```javascript
import React, { useState, useEffect, useCallback } from 'react';

const OPERATORS = ['+', '-', '*', '/'];

function evaluateExpression(expr) {
  const tokens = expr.match(/(\d+\.?\d*|\.\d+|[+\-*/])/g);
  if (!tokens || tokens.length === 0) return '0';

  const values = [];
  const ops = [];

  const precedence = (op) => (op === '*' || op === '/' ? 2 : 1);

  const applyOp = () => {
    const b = values.pop();
    const a = values.pop();
    const op = ops.pop();
    if (a === undefined || b === undefined) throw new Error('Invalid');
    if (op === '+') values.push(a + b);
    else if (op === '-') values.push(a - b);
    else if (op === '*') values.push(a * b);
    else if (op === '/') {
      if (b === 0) throw new Error('DivideByZero');
      values.push(a / b);
    }
  };

  for (let i = 0; i < tokens.length; i += 1) {
    const token = tokens[i];
    if (!OPERATORS.includes(token)) {
      values.push(parseFloat(token));
    } else {
      if (token === '-' && (i === 0 || OPERATORS.includes(tokens[i - 1]))) {
        const nextToken = tokens[i + 1];
        if (!nextToken || OPERATORS.includes(nextToken)) throw new Error('Invalid');
        values.push(-parseFloat(nextToken));
        i += 1;
        continue;
      }
      while (ops.length > 0 && precedence(ops[ops.length - 1]) >= precedence(token)) {
        applyOp();
      }
      ops.push(token);
    }
  }

  while (ops.length > 0) {
    applyOp();
  }

  const result = values[0];
  if (!Number.isFinite(result)) throw new Error('Invalid');
  return String(Number(result.toPrecision(12)));
}

function Calculator() {
  const [expression, setExpression] = useState('0');
  const [history, setHistory] = useState('');

  const handleClear = useCallback(() => {
    setExpression('0');
    setHistory('');
  }, []);

  const handleBackspace = useCallback(() => {
    setExpression((prev) => {
      if (prev === 'Error' || prev.length <= 1) return '0';
      return prev.slice(0, -1);
    });
  }, []);

  const handleInput = useCallback((value) => {
    setExpression((prev) => {
      if (prev === 'Error') {
        return OPERATORS.includes(value) ? '0' : value;
      }

      const lastChar = prev[prev.length - 1];

      if (OPERATORS.includes(value)) {
        if (OPERATORS.includes(lastChar)) {
          return prev.slice(0, -1) + value;
        }
        return prev + value;
      }

      if (value === '.') {
        const parts = prev.split(/[+\-*/]/);
        const currentNumber = parts[parts.length - 1];
        if (currentNumber.includes('.')) return prev;
        if (OPERATORS.includes(lastChar)) return prev + '0.';
        return prev + '.';
      }

      if (prev === '0') return value;
      return prev + value;
    });
  }, []);

  const handlePercent = useCallback(() => {
    setExpression((prev) => {
      if (prev === 'Error') return '0';
      try {
        const current = evaluateExpression(prev);
        return String(Number((parseFloat(current) / 100).toPrecision(12)));
      } catch {
        return 'Error';
      }
    });
  }, []);

  const handleEquals = useCallback(() => {
    setExpression((prev) => {
      if (prev === 'Error') return '0';
      const cleaned = OPERATORS.includes(prev[prev.length - 1])
        ? prev.slice(0, -1)
        : prev;
      try {
        const result = evaluateExpression(cleaned);
        setHistory(`${cleaned} =`);
        return result;
      } catch {
        setHistory(cleaned);
        return 'Error';
      }
    });
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key >= '0' && e.key <= '9') handleInput(e.key);
      else if (e.key === '.') handleInput('.');
      else if (OPERATORS.includes(e.key)) handleInput(e.key);
      else if (e.key === '%') handlePercent();
      else if (e.key === 'Enter' || e.key === '=') {
        e.preventDefault();
        handleEquals();
      } else if (e.key === 'Backspace') handleBackspace();
      else if (e.key === 'Escape') handleClear();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleInput, handlePercent, handleEquals, handleBackspace, handleClear]);

  const displayText = expression
    .replace(/\*/g, '×')
    .replace(/\//g, '÷');

  return (
    <section className="calculator" aria-label="Simple Calculator">
      <div className="calc-display">
        <div className="calc-history" aria-live="polite">
          {history || '\u00A0'}
        </div>
        <div className="calc-value" role="status" aria-live="polite">
          {displayText}
        </div>
      </div>

      <div className="calc-grid">
        <button type="button" className="btn btn-muted" onClick={handleClear}>
          C
        </button>
        <button
          type="button"
          className="btn btn-muted"
          onClick={handleBackspace}
          aria-label="Backspace"
        >
          ⌫
        </button>
        <button type="button" className="btn btn-muted" onClick={handlePercent}>
          %
        </button>
        <button type="button" className="btn btn-op" onClick={() => handleInput('/')}>
          ÷
        </button>

        <button type="button" className="btn" onClick={() => handleInput('7')}>
          7
        </button>
        <button type="button" className="btn" onClick={() => handleInput('8')}>
          8
        </button>
        <button type="button" className="btn" onClick={() => handleInput('9')}>
          9
        </button>
        <button type="button" className="btn btn-op" onClick={() => handleInput('*')}>
          ×
        </button>

        <button type="button" className="btn" onClick={() => handleInput('4')}>
          4
        </button>
        <button type="button" className="btn" onClick={() => handleInput('5')}>
          5
        </button>
        <button type="button" className="btn" onClick={() => handleInput('6')}>
          6
        </button>
        <button type="button" className="btn btn-op" onClick={() => handleInput('-')}>
          −
        </button>

        <button type="button" className="btn" onClick={() => handleInput('1')}>
          1
        </button>
        <button type="button" className="btn" onClick={() => handleInput('2')}>
          2
        </button>
        <button type="button" className="btn" onClick={() => handleInput('3')}>
          3
        </button>
        <button type="button" className="btn btn-op" onClick={() => handleInput('+')}>
          +
        </button>

        <button type="button" className="btn btn-zero" onClick={() => handleInput('0')}>
          0
        </button>
        <button type="button" className="btn" onClick={() => handleInput('.')}>
          .
        </button>
        <button type="button" className="btn btn-equals" onClick={handleEquals}>
          =
        </button>
      </div>
    </section>
  );
}

export default Calculator;
```

### `src/Calculator.css`
```css
:root {
  --bg: #f7f7f5;
  --surface: #ffffff;
  --surface-muted: #f1f1ed;
  --surface-hover: #e7e7e1;
  --border: #e4e4de;
  --text: #18181b;
  --text-muted: #71717a;
  --accent: #18181b;
  --accent-text: #ffffff;
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  background-color: var(--bg);
  color: var(--text);
  line-height: 1.5;
  -webkit-font-smoothing: antialiased;
}

.app-shell {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  padding: 32px 16px 24px;
}

.app-header {
  text-align: center;
}

.app-tag {
  display: inline-block;
  font-size: 0.72rem;
  font-weight: 600;
  letter-spacing: 0.12em;
  color: var(--text-muted);
  border: 1px solid var(--border);
  background: var(--surface);
  padding: 2px 10px;
  border-radius: 999px;
  margin-bottom: 8px;
}

.app-header h1 {
  font-size: 1.35rem;
  font-weight: 600;
  letter-spacing: -0.02em;
}

.app-main {
  width: 100%;
  display: flex;
  justify-content: center;
  margin: 24px 0;
}

.calculator {
  width: 100%;
  max-width: 340px;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 20px;
  padding: 20px;
  box-shadow: 0 8px 24px rgba(24, 24, 27, 0.04);
}

.calc-display {
  background: var(--bg);
  border: 1px solid var(--border);
  border-radius: 14px;
  padding: 16px;
  margin-bottom: 16px;
  text-align: right;
  overflow: hidden;
}

.calc-history {
  font-size: 0.82rem;
  color: var(--text-muted);
  min-height: 1.2em;
  margin-bottom: 4px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.calc-value {
  font-size: 2rem;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  letter-spacing: -0.02em;
  white-space: nowrap;
  overflow-x: auto;
}

.calc-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 10px;
}

.btn {
  appearance: none;
  border: 1px solid var(--border);
  background: var(--surface);
  color: var(--text);
  font-family: inherit;
  font-size: 1.1rem;
  font-weight: 500;
  height: 54px;
  border-radius: 12px;
  cursor: pointer;
  transition: background-color 0.15s ease, transform 0.08s ease;
}

.btn:hover {
  background: var(--surface-muted);
}

.btn:active {
  transform: scale(0.97);
}

.btn-muted {
  background: var(--surface-muted);
  color: var(--text-muted);
}

.btn-muted:hover {
  background: var(--surface-hover);
  color: var(--text);
}

.btn-op {
  background: var(--surface-muted);
  color: var(--text);
  font-weight: 600;
}

.btn-op:hover {
  background: var(--surface-hover);
}

.btn-zero {
  grid-column: span 2;
}

.btn-equals {
  background: var(--accent);
  color: var(--accent-text);
  border-color: var(--accent);
  font-weight: 600;
}

.btn-equals:hover {
  background: #27272a;
}

.app-footer {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 0.8rem;
  color: var(--text-muted);
  letter-spacing: 0.03em;
  padding-top: 8px;
}

.footer-sep {
  color: var(--border);
}

@media (max-width: 400px) {
  .calculator {
    padding: 16px;
  }

  .btn {
    height: 48px;
  }
}
```

## OUTPUT
The Simple Calculator renders a centered, minimalistic card with an expression history line, tabular numeric display, responsive 4-column keypad, full keyboard input support, and a footer displaying `KUKKADAPU CHARAN TEJ | 212224040167`.

## RESULT
The program for developing a simple calculator in React.js is executed successfully.
