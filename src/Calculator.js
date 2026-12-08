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
