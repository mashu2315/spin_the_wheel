import { useState } from 'react'
import './App.css'
import Wheel from './components'

function App() {
  // each item has a label and optional weight for probability
  const [items, setItems] = useState([
    { label: 'Surprise gift', weight: 1 },
    { label: 'Complimentary dessert', weight: 5 },
    { label: '10% off on bill', weight: 5 },
    { label: 'Better Luck Next Time', weight: 20 },
  ]);

  const [result, setResult] = useState(null);

  const updateItem = (index, field, value) => {
    setItems((prev) => {
      const next = [...prev];
      next[index] = { ...next[index], [field]: value };
      return next;
    });
  };

  const addItem = () => {
    setItems((prev) => [...prev, { label: '', weight: 1 }]);
  };

  const removeItem = (index) => {
    setItems((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSelectItem = (selectedIndex) => {
    const item = items[selectedIndex];
    if (!item) return;

    const label =
      item && typeof item === 'object' ? item.label || '' : item || '';
    const normalized = label.toLowerCase();
    const isLose = normalized.includes('better luck');

    setResult({
      label: label || 'No label',
      isWin: !isLose,
    });
  };

  return (
    <div className="App">
      <h1>What should you eat today?</h1>
      <p className="subtitle">Tap the wheel or hit spin and let luck decide your next meal.</p>

      <div className="layout-main">
        <div className="editor">
          <h2>Wheel items</h2>
          <p className="editor-helper">
            Adjust labels and weights. Higher weight means a higher chance of being picked.
          </p>
          {items.map((item, idx) => (
            <div key={idx} className="editor-row">
              <input
                type="text"
                value={item.label}
                placeholder="Label"
                onChange={(e) => updateItem(idx, 'label', e.target.value)}
              />
              <input
                type="number"
                min="0"
                value={item.weight}
                onChange={(e) =>
                  updateItem(idx, 'weight', parseFloat(e.target.value) || 0)
                }
              />
              <button type="button" onClick={() => removeItem(idx)}>
                ✖
              </button>
            </div>
          ))}
          <button className="primary-button" type="button" onClick={addItem}>
            + Add item
          </button>
        </div>

        <div className="wheel-section">
          <Wheel items={items} onSelectItem={handleSelectItem} />
          <p className="wheel-hint">Click the wheel to spin.</p>
        </div>
      </div>

      {result && (
        <div className="result-overlay" onClick={() => setResult(null)}>
          <div
            className="result-dialog"
            onClick={(e) => {
              e.stopPropagation();
            }}
          >
            <h2>{result.isWin ? 'Yeah, you win!' : 'Better Luck Next Time'}</h2>
            <p>
              Result:&nbsp;<strong>{result.label}</strong>
            </p>
            <button
              className="result-close-button"
              type="button"
              onClick={() => setResult(null)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App
