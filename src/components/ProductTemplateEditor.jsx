import React from 'react'

export default function ProductTemplateEditor({ product, onBack, onPublish, onChange }) {
  function updatePhase(idx, patch) {
    const next = { ...product, phases: product.phases.map((ph, i) => i === idx ? { ...ph, ...patch } : ph) }
    onChange && onChange(next)
  }

  return (
    <div className="template-editor">
      <h4>Editing: {product.name}</h4>
      <button onClick={onBack}>Back to products</button>

      <div className="phases">
        {product.phases.map((ph, idx) => (
          <div key={ph.id} className="phase">
            <div className="phase-name">{ph.name}</div>
            <label>
              TL:
              <select
                value={ph.tl || ''}
                onChange={(e) => updatePhase(idx, { tl: e.target.value })}
              >
                <option value="">-- unassigned --</option>
                <option value="tl1">Alice (Team A)</option>
                <option value="tl2">Bob (Team B)</option>
              </select>
            </label>
            <label>
              Duration (days):
              <input
                type="number"
                value={ph.duration}
                onChange={(e) => {
                  const v = parseInt(e.target.value || '0', 10)
                  updatePhase(idx, { duration: v })
                }}
                min="0"
              />
            </label>
          </div>
        ))}
      </div>

      <div className="editor-actions">
        <button onClick={() => onPublish(product)}>Publish Order</button>
      </div>
    </div>
  )
}
