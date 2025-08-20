import { useEffect, useState } from 'react';
import { api } from '../services/api';
import './AdminComplaints.css';

export default function AdminComplaints() {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchComplaints = async () => {
      try {
        const response = await api.getAdminComplaints();
        
        if (response.ok) {
          const data = await response.json();
          setComplaints(data);
        } else {
          setError('Failed to fetch complaints');
        }
      } catch (err) {
        console.error('Error fetching complaints:', err);
        setError('Network error');
      } finally {
        setLoading(false);
      }
    };

    fetchComplaints();
  }, []);

  if (loading) return <div>Loading complaints...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div className="admin-complaints-container">
      <h2>User Complaints</h2>
      <table className="admin-complaints-table">
        <thead>
          <tr>
            <th>User</th>
            <th>Category</th>
            <th>Description</th>
            <th>Date</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {complaints.map(c => (
            <tr key={c.id}>
              <td>{c.userName}</td>
              <td>{c.category}</td>
              <td>{c.description}</td>
              <td>{new Date(c.date).toLocaleDateString()}</td>
              <td>
                <span className={`status-badge ${c.status}`}>
                  {c.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
} 