import { useEffect, useState } from 'react';

export default function Recommendations({ productIds }) {
  const [items, setItems] = useState([]);
  const key = productIds.join(',');

  useEffect(() => {
    if (!key) return;
    fetch(`https://ecommerce-backend-6m5s.onrender.com/api/analytics/recommendations?productIds=${key}`)
      .then(r => r.json())
      .then(d => setItems(d.recommendations || []))
      .catch(console.error);
  }, [key]);

  if (!items.length) return null;

  return (
    <section style={{ marginTop: 32 }}>
      <h3>Customers also bought</h3>
      <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
        {items.map(p => (
          <div key={p._id} style={{ width: 160 }}>
            <img src={p.image} alt={p.name} style={{ width: '100%' }} />
            <p>{p.name}</p>
            <strong>₹{p.price}</strong>
          </div>
        ))}
      </div>
    </section>
  );
}