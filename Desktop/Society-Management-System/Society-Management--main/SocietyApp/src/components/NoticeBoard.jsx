import React, { useEffect, useState } from 'react';
import { getNotices, createNotice } from '../services/api';
import './NoticeBoard.css';

const NoticeBoard = () => {
  const [notices, setNotices] = useState([]);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [date, setDate] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Demo: set isAdmin to false by default. Replace with real auth logic (e.g., from user context or props).
  const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
  const isAdmin = currentUser.role === 'admin';

  const fetchNotices = async () => {
    setLoading(true);
    try {
      const data = await getNotices();
      setNotices(data);
    } catch (err) {
      setError('Failed to fetch notices');
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchNotices();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    try {
      // Convert date to ISO string for backend compatibility
      const isoDate = new Date(date).toISOString();
      await createNotice({ title, content, date: isoDate });
      setSuccess('Notice added successfully!');
      setTitle('');
      setContent('');
      setDate('');
      fetchNotices();
    } catch (err) {
      // Show detailed error message if available
      setError('Failed to add notice: ' + (err.message || err));
    }
  };

  return (
    <div className="notice-board-wrapper">
      <h2 className="notice-board-title">Society Notices</h2>
      {loading && <p>Loading...</p>}
      {error && <p className="notice-error">{error}</p>}
      {success && <p className="notice-success">{success}</p>}
      <ul className="notice-list">
        {notices.map((notice) => (
          <li key={notice.id} className="notice-item">
            <strong className="notice-title">{notice.title}</strong> <br />
            <span className="notice-content">{notice.content}</span> <br />
            <small className="notice-date">{notice.date}</small>
          </li>
        ))}
      </ul>
      {isAdmin && (
        <div className="notice-form-section">
          <h3>Add Notice</h3>
          <form className="notice-form" onSubmit={handleSubmit}>
            <div>
              <input
                type="text"
                placeholder="Title"
                value={title}
                onChange={e => setTitle(e.target.value)}
                required
                className="notice-input"
              />
            </div>
            <div>
              <textarea
                placeholder="Content"
                value={content}
                onChange={e => setContent(e.target.value)}
                required
                className="notice-input"
              />
            </div>
            <div>
              <input
                type="date"
                value={date}
                onChange={e => setDate(e.target.value)}
                required
                className="notice-input"
              />
            </div>
            <button type="submit" className="notice-submit-btn">Send Notice</button>
          </form>
        </div>
      )}
    </div>
  );
};

export default NoticeBoard; 