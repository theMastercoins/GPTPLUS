// ============================================================
//  ModelSwitcher.jsx — Top-bar model selector dropdown
// ============================================================
import { useState, useRef, useEffect } from 'react';
import { MODELS } from '../utils/api';
import { Icons } from './Icons';

export function ModelSwitcher({ selectedModel, onSelect }) {
  const [open, setOpen] = useState(false);
  const ref             = useRef(null);

  // Close on outside click
  useEffect(() => {
    if (!open) return;
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [open]);

  const handleSelect = (model) => {
    onSelect(model);
    setOpen(false);
  };

  return (
    <div ref={ref} style={{ position: 'relative' }}>
      <button
        className={`model-switcher ${open ? 'open' : ''}`}
        onClick={() => setOpen(v => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        <span>{selectedModel.name}</span>
        <span className="chevron">
          <Icons.Chevron dir="down" />
        </span>
      </button>

      {open && (
        <div className="model-dropdown" role="listbox">
          <div style={{ padding: '4px 10px 8px', fontSize: 11, fontWeight: 600, color: 'var(--text-muted)', letterSpacing: '0.05em', textTransform: 'uppercase' }}>
            Select a model
          </div>
          {MODELS.map(model => (
            <div
              key={model.id}
              className={`model-option ${selectedModel.id === model.id ? 'selected' : ''}`}
              onClick={() => handleSelect(model)}
              role="option"
              aria-selected={selectedModel.id === model.id}
            >
              <div className="model-option-left">
                <span className="model-option-name">{model.name}</span>
                <span className="model-option-desc">{model.desc}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                {model.free && (
                  <span style={{
                    fontSize: 10, fontWeight: 600, padding: '2px 5px', borderRadius: 4,
                    background: 'rgba(16, 163, 127, 0.15)', color: 'var(--accent)',
                    letterSpacing: '0.04em',
                  }}>
                    FREE
                  </span>
                )}
                {selectedModel.id === model.id && (
                  <span className="model-check"><Icons.Check /></span>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ModelSwitcher;
