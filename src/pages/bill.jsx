import React from 'react';
import '../styles/appointments.css';

export default function Bill() {
  // read stored appointments and bookings (safe parsing)
  let appointments = [];
  let bookings = [];
  try { appointments = JSON.parse(localStorage.getItem('wellnest:appointments') || '[]'); } catch { appointments = []; }
  try { bookings = JSON.parse(localStorage.getItem('wellnest:bookings') || '[]'); } catch { bookings = []; }

  const appointmentItems = (appointments || []).map((a, idx) => ({
    id: `appt-${a.id || idx}`,
    desc: `Consultation: ${a.type || 'General'}` + (a.hospital ? ` — ${a.hospital}` : ''),
    qty: 1,
    rate: a.charge || 0,
  }));

  const bookingItems = (bookings || []).map((b) => ({ id: `book-${b.id}`, desc: `Bed Booking — ${b.hospital}`, qty: 1, rate: b.price || 0 }));

  const items = [...appointmentItems, ...bookingItems];

  const subtotal = items.reduce((s, it) => s + (it.qty || 0) * (it.rate || 0), 0);
  const taxPercent = 5;
  const tax = Math.round((subtotal * taxPercent) / 100);
  const discount = 0;
  const total = subtotal + tax - discount;

  const printBill = () => window.print();

  return (
    <div style={{ padding: 20 }}>
      <div style={{ maxWidth: 900, margin: '0 auto', background: '#fff', padding: 20, borderRadius: 12, boxShadow: '0 10px 40px rgba(0,0,0,0.05)' }}>
        <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
          <div>
            <h2 style={{ margin: 0 }}>Invoice</h2>
            <div style={{ color: '#6b7280' }}>{(bookings[0] && bookings[0].hospital) || (appointments[0] && appointments[0].hospital) || '—'}</div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontWeight: 700 }}>{`BILL-${new Date().toISOString().slice(0,10).replace(/-/g,'')}-${Math.floor(Math.random()*900+100)}`}</div>
            <div style={{ color: '#6b7280' }}>{new Date().toISOString().slice(0,10)}</div>
          </div>
        </header>

        <section style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 18 }}>
          <div>
            <div style={{ fontWeight: 700 }}>Bill To</div>
            <div>{(appointments[0] && appointments[0].patient) || 'Self'}</div>
            <div style={{ color: '#6b7280' }}>Patient ID: P-0001</div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontWeight: 700 }}>Payment Method</div>
            <div>Card / Cash</div>
          </div>
        </section>

        <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: 18 }}>
          <thead>
            <tr style={{ textAlign: 'left', borderBottom: '1px solid #eef2ff' }}>
              <th style={{ padding: '8px 6px' }}>Description</th>
              <th style={{ padding: '8px 6px', width: 100 }}>Qty</th>
              <th style={{ padding: '8px 6px', width: 140 }}>Rate</th>
              <th style={{ padding: '8px 6px', width: 140 }}>Amount</th>
            </tr>
          </thead>
          <tbody>
            {items.length === 0 ? (
              <tr><td colSpan={4} style={{ padding: 20, textAlign: 'center', color: '#6b7280' }}>No charges yet. Book appointments or beds to generate a bill.</td></tr>
            ) : (
              items.map((it) => (
                <tr key={it.id} style={{ borderBottom: '1px solid #f3f4f6' }}>
                  <td style={{ padding: '12px 6px' }}>{it.desc}</td>
                  <td style={{ padding: '12px 6px' }}>{it.qty}</td>
                  <td style={{ padding: '12px 6px' }}>₹{it.rate}</td>
                  <td style={{ padding: '12px 6px' }}>₹{(it.qty || 0) * (it.rate || 0)}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 12 }}>
          <div style={{ width: 320, background: '#fafafa', padding: 12, borderRadius: 8 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}><div>Subtotal</div><div>₹{subtotal}</div></div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}><div>Tax ({taxPercent}%)</div><div>₹{tax}</div></div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}><div>Discount</div><div>-₹{discount}</div></div>
            <hr />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 800, fontSize: 18 }}><div>Total</div><div>₹{total}</div></div>
          </div>
        </div>

        <div style={{ marginTop: 18, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ color: '#6b7280' }}>Thank you.</div>
          <div>
            <button onClick={printBill} className="btn btn-primary">Print / Save</button>
          </div>
        </div>
      </div>
    </div>
  );
}
