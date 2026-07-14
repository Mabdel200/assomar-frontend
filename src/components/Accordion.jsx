import { useState } from 'react'

export default function Accordion({ items, defaultOpen = 0 }) {
  const [openIndex, setOpenIndex] = useState(defaultOpen)

  return (
    <div className="acc-list">
      {items.map((item, i) => (
        <div key={i} className={`acc-item ${openIndex === i ? 'open' : ''}`}>
          <div className="acc-head" onClick={() => setOpenIndex(openIndex === i ? -1 : i)}>
            <h4>{item.q}</h4>
            <div className="acc-plus">+</div>
          </div>
          <div className="acc-body"><p>{item.a}</p></div>
        </div>
      ))}
    </div>
  )
}
