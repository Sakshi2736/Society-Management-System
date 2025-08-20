import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Form, Button, Container, Row, Col, Card, Table, Modal } from 'react-bootstrap';
import { FaExclamationCircle, FaCalendarAlt, FaAlignLeft, FaEdit, FaTrash } from 'react-icons/fa';
import { api } from '../services/api';
import './ComplaintForm.css';
import React from 'react';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error("Error caught:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return <h2>Something went wrong.</h2>;
    }
    return this.props.children;
  }
}

export default function ComplaintForm() {
  const [formData, setFormData] = useState({
    category: '',
    description: '',
    date: new Date().toISOString().split('T')[0]
  });
  const [complaints, setComplaints] = useState([]);
  const [editingComplaint, setEditingComplaint] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [complaintToDelete, setComplaintToDelete] = useState(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    if (!currentUser || !api.isAuthenticated()) {
      navigate('/login');
      return;
    }
    loadComplaints();
  }, [navigate]);

  const loadComplaints = async () => {
    try {
      setLoading(true);
      const response = await api.getUserComplaints();
      
      if (response.ok) {
        const data = await response.json();
        setComplaints(data);
      } else {
        console.error('Failed to load complaints:', response.statusText);
        setError('Failed to load complaints');
      }
    } catch (error) {
      console.error('Failed to load complaints:', error);
      setError('Failed to load complaints');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const resetForm = () => {
    setFormData({
      category: '',
      description: '',
      date: new Date().toISOString().split('T')[0]
    });
    setEditingComplaint(null);
    setError('');
    setSuccess('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      const currentUser = JSON.parse(localStorage.getItem('currentUser'));
      if (!currentUser || !api.isAuthenticated()) {
        setError('Please login to submit a complaint');
        navigate('/login');
        return;
      }

      const complaintData = {
        category: formData.category,
        description: formData.description,
        date: new Date(formData.date)
      };

      let response;
      if (editingComplaint) {
        // Update existing complaint
        response = await api.updateComplaint(editingComplaint.id, complaintData);
        if (response.ok) {
          setSuccess('Complaint updated successfully!');
        } else {
          const errorData = await response.json();
          setError(errorData.message || 'Failed to update complaint');
        }
      } else {
        // Submit new complaint
        response = await api.submitComplaint(complaintData);
        if (response.ok) {
          setSuccess('Complaint submitted successfully!');
        } else {
          const errorData = await response.json();
          setError(errorData.message || 'Failed to submit complaint');
        }
      }

      if (response.ok) {
        resetForm();
        await loadComplaints();
      }
    } catch (error) {
      console.error('Error submitting complaint:', error);
      setError('Failed to submit complaint. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (complaint) => {
    setEditingComplaint(complaint);
    setFormData({
      category: complaint.category,
      description: complaint.description,
      date: new Date(complaint.date).toISOString().split('T')[0]
    });
    setError('');
    setSuccess('');
  };

  const handleDelete = (complaint) => {
    setComplaintToDelete(complaint);
    setShowDeleteModal(true);
  };

  const confirmDelete = async () => {
    try {
      setLoading(true);
      const response = await api.deleteComplaint(complaintToDelete.id);
      
      if (response.ok) {
        setSuccess('Complaint deleted successfully!');
        await loadComplaints();
      } else {
        const errorData = await response.json();
        setError(errorData.message || 'Failed to delete complaint');
      }
    } catch (error) {
      console.error('Error deleting complaint:', error);
      setError('Failed to delete complaint');
    } finally {
      setLoading(false);
      setShowDeleteModal(false);
      setComplaintToDelete(null);
    }
  };

  const cancelEdit = () => {
    resetForm();
  };

  return (
    <ErrorBoundary>
      <div className="complaint-responsive-wrapper">
        <div className="complaint-columns">
          <div className="complaint-form-section">
            <div className="complaint-form-card">
              <h2 className="text-center mb-4">
                {editingComplaint ? 'Edit Complaint' : 'File a Complaint'}
              </h2>
              {error && (
                <div className="alert alert-danger" role="alert">
                  {error}
                </div>
              )}
              {success && (
                <div className="alert alert-success" role="alert">
                  {success}
                </div>
              )}
              <form onSubmit={handleSubmit}>
                <div className="form-group mb-4">
                  <label className="form-label">
                    <FaExclamationCircle className="me-2" />
                    Category
                  </label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    required
                    disabled={loading}
                    className="form-select complaint-dropdown"
                  >
                    <option value="">Select a category</option>
                    <option value="Maintenance">Maintenance</option>
                    <option value="Security">Security</option>
                    <option value="Cleaning">Cleaning</option>
                    <option value="Noise">Noise</option>
                    <option value="Parking">Parking</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div className="form-group mb-4">
                  <label className="form-label">
                    <FaAlignLeft className="me-2" />
                    Description
                  </label>
                  <textarea
                    rows={4}
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    placeholder="Please describe your complaint in detail..."
                    required
                    disabled={loading}
                    className="form-control"
                  />
                </div>
                <div className="form-group mb-4">
                  <label className="form-label">
                    <FaCalendarAlt className="me-2" />
                    Date
                  </label>
                  <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    required
                    disabled={loading}
                    className="form-control"
                  />
                </div>
                <div className="button-group">
                  <button
                    type="submit"
                    className="submit-button"
                    disabled={loading}
                  >
                    {loading ? 'Processing...' : (editingComplaint ? 'Update Complaint' : 'Submit Complaint')}
                  </button>
                  {editingComplaint && (
                    <button
                      type="button"
                      onClick={cancelEdit}
                      className="cancel-button"
                      disabled={loading}
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </form>
            </div>
          </div>
          <div className="complaints-list-section">
            <div className="complaints-list-card">
              <h3 className="mb-4">Your Complaints</h3>
              {loading ? (
                <p className="text-center text-muted">Loading complaints...</p>
              ) : complaints.length === 0 ? (
                <p className="text-center text-muted">No complaints filed yet.</p>
              ) : (
                <div className="complaints-table-wrapper">
                  <table className="table complaints-table" >
                    <thead>
                      <tr>
                        <th>Category</th>
                        <th>Date</th>
                        <th>Status</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {complaints.map(complaint => (
                        <tr key={complaint.id}>
                          <td>{complaint.category}</td>
                          <td>{new Date(complaint.date).toLocaleDateString()}</td>
                          <td>
                            <span className={`status-badge ${complaint.status || 'pending'}`}>
                              {complaint.status || 'pending'}
                            </span>
                          </td>
                          <td>
                            <button
                              type="button"
                              className="btn-outline-primary me-2"
                              onClick={() => handleEdit(complaint)}
                              disabled={loading}
                            >
                              <FaEdit />
                            </button>
                            <button
                              type="button"
                              className="btn-outline-danger"
                              onClick={() => handleDelete(complaint)}
                              disabled={loading}
                            >
                              <FaTrash />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>
        {/* Delete Confirmation Modal */}
        <Modal show={showDeleteModal} onHide={() => setShowDeleteModal(false)} centered>
          <Modal.Header closeButton>
            <Modal.Title>Confirm Delete</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            Are you sure you want to delete this complaint? This action cannot be undone.
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowDeleteModal(false)} disabled={loading}>
              Cancel
            </Button>
            <Button variant="danger" onClick={confirmDelete} disabled={loading}>
              {loading ? 'Deleting...' : 'Delete'}
            </Button>
          </Modal.Footer>
        </Modal>
      </div>
    </ErrorBoundary>
  );
}
