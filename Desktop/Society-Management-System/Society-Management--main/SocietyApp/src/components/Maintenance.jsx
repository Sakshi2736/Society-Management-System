import React, { useEffect, useState } from 'react';
import './Maintenance.css';
import { api } from '../services/api';

export default function Maintenance() {
  const [payments, setPayments] = useState([]);
  const [amount, setAmount] = useState('');
  const [date, setDate] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const fetchPayments = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await api.getMaintenancePayments();
      setPayments(data);
    } catch (err) {
      setError('Failed to fetch payments');
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchPayments();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);
    try {
      await api.createMaintenancePayment({ amount, paymentDate: date });
      setSuccess('Payment successful!');
      setAmount('');
      setDate('');
      fetchPayments();
    } catch (err) {
      setError('Failed to make payment: ' + (err.message || err));
    }
    setLoading(false);
  };

  return (
    <div className="maintenance-wrapper">
      <h2 className="maintenance-title">Maintenance Payments</h2>
      {error && <div className="maintenance-error">{error}</div>}
      {success && <div className="maintenance-success">{success}</div>}
      <form className="maintenance-form" onSubmit={handleSubmit}>
        <label htmlFor="maintenance-amount" style={{fontWeight:600,marginBottom:2}}>Amount (₹)</label>
        <input
          id="maintenance-amount"
          type="number"
          min="1"
          step="0.01"
          placeholder="Amount (₹)"
          value={amount}
          onChange={e => setAmount(e.target.value)}
          required
          className="maintenance-input"
        />
        <label htmlFor="maintenance-date" style={{fontWeight:600,marginBottom:2}}>Date</label>
        <input
          id="maintenance-date"
          type="date"
          value={date}
          onChange={e => setDate(e.target.value)}
          required
          className="maintenance-input"
        />
        <button type="submit" className="maintenance-btn" disabled={loading}>
          {loading ? 'Processing...' : 'Pay Maintenance'}
        </button>
      </form>
      <h3 className="maintenance-history-title">Payment History</h3>
      <div className="maintenance-table-wrapper">
        <table className="maintenance-table">
          <thead>
            <tr>
              <th>Amount (₹)</th>
              <th>Date</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {payments.length === 0 ? (
              <tr><td colSpan="3" className="text-center">No payments yet.</td></tr>
            ) : (
              payments.map((p, i) => (
                <tr key={i}>
                  <td>{p.amount}</td>
                  <td>{(() => { const d = new Date(p.paymentDate || p.date); return isNaN(d) ? 'Invalid date' : d.toLocaleDateString(); })()}</td>
                  <td>{p.status || 'Paid'}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
} 