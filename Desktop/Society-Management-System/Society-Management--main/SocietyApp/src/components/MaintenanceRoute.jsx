import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import UserMaintenancePaymentPage from './Maintenance';

export default function MaintenanceRoute() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('currentUser'));

  useEffect(() => {
    if (!user) {
      navigate('/login', { replace: true });
    } else if (user.role === 'admin') {
      navigate('/admin/assign-maintenance', { replace: true });
    }
  }, [user, navigate]);

  if (!user) return null; // Will redirect
  if (user.role === 'user') return <UserMaintenancePaymentPage />;
  if (user.role === 'admin') return null; // Will redirect
  return <div>Unauthorized role.</div>;
} 