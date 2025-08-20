import React, { useEffect, useState } from 'react';
import { api } from '../services/api';
import './Maintenance.css';

export default function AdminAssignMaintenance() {
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState('');
  const [amount, setAmount] = useState('');
  const [date, setDate] = useState('');
  const [status, setStatus] = useState('Paid');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    api.getUsers().then(setUsers).catch(() => setError('Failed to load users'));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);
    try {
      await api.createMaintenancePayment({
        userId: selectedUser,
        amount,
        paymentDate: date,
        status
      });
      setSuccess('Maintenance payment assigned successfully!');
      setAmount('');
      setDate('');
      setStatus('Paid');
      setSelectedUser('');
    } catch (err) {
      setError('Failed to assign payment: ' + (err.message || err));
    }
    setLoading(false);
  };

  return (
    <div className="maintenance-wrapper">
      <h2 className="maintenance-title">Assign Maintenance Payment</h2>
      {error && <div className="maintenance-error">{error}</div>}
      {success && <div className="maintenance-success">{success}</div>}
      <form className="maintenance-form" onSubmit={handleSubmit}>
        <select
          value={selectedUser}
          onChange={e => setSelectedUser(e.target.value)}
          required
          className="maintenance-input"
        >
          <option value="">Select User</option>
          {users.map(u => (
            <option key={u.id} value={u.id}>{u.username}</option>
          ))}
        </select>
        <input
          type="number"
          min="1"
          step="0.01"
          placeholder="Amount (₹)"
          value={amount}
          onChange={e => setAmount(e.target.value)}
          required
          className="maintenance-input"
        />
        <input
          type="date"
          value={date}
          onChange={e => setDate(e.target.value)}
          required
          className="maintenance-input"
        />
        <select
          value={status}
          onChange={e => setStatus(e.target.value)}
          className="maintenance-input"
        >
          <option value="Paid">Paid</option>
          <option value="Pending">Pending</option>
        </select>
        <button type="submit" className="maintenance-btn" disabled={loading || !selectedUser}>
          {loading ? 'Assigning...' : 'Assign Payment'}
        </button>
      </form>
    </div>
  );
} 