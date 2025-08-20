import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Signup from './components/Signup';
import Login from './components/Login';
import Home from './pages/Home';
import ComplaintForm from './components/ComplaintForm';
import Layout from './components/Layout';
import About from './pages/About';
import AdminLogin from './components/AdminLogin';
import AdminComplaints from './components/AdminComplaints';
import NoticeBoard from './components/NoticeBoard';
import AdminAssignMaintenance from './components/AdminAssignMaintenance';
import Maintenance from './components/Maintenance';
import MaintenanceRoute from './components/MaintenanceRoute';

function App() {
  // Helper to check admin
  const isAdmin = () => {
    const user = JSON.parse(localStorage.getItem('currentUser'));
    return user && (user.role === 'admin' || user.isAdmin === true);
  };

  return (
    <Router>
      <Routes>
        {/* Public routes with navbar */}
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/home" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/about" element={<About />} />
          <Route path="/admin/login" element={<AdminLogin />} />
        </Route>

        {/* Protected routes */}
        <Route element={<Layout />}>
          <Route path="/complaints" element={<ComplaintForm />} />
          <Route path="/profile" element={<div>Profile Page</div>} />
          <Route path="/notices" element={<NoticeBoard />} />
          <Route path="/maintenance" element={<MaintenanceRoute />} />
          <Route path="/admin/complaints" element={<AdminComplaints />} />
          <Route path="/admin/assign-maintenance" element={<AdminAssignMaintenance />} />
        </Route>

        {/* Redirect unknown routes to home */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
