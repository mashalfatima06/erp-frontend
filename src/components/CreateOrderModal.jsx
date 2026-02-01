import React, { useState } from 'react'
import ProductTemplateEditor from './ProductTemplateEditor'

export default function CreateOrderModal({ products, onClose, onPublish }) {
  const [selected, setSelected] = useState(null)

  function selectProduct(p) {
    // clone product to allow editing phases
    setSelected({ ...p, phases: p.phases.map(ph => ({ ...ph })) })
  }
  return (
    <div className="modal-backdrop">
      <div className="modal">
        <header>
          <h3>Create Order</h3>
          <button onClick={onClose}>Close</button>
        </header>

        {!selected && (
          <div className="product-list">
            <h4>Select Product</h4>
            <ul>
              {products.map((p) => (
                <li key={p.id}>
                  <button onClick={() => selectProduct(p)}>{p.name}</button>
                </li>
              ))}
            </ul>
          </div>
        )}

        {selected && (
          <ProductTemplateEditor
            product={selected}
            onBack={() => setSelected(null)}
            onPublish={(p) => onPublish(p)}
            onChange={(p) => setSelected(p)}
          />
        )}
      </div>
    </div>
  )
}
