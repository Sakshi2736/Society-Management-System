import { useNavigate, useLocation } from 'react-router-dom';
import { Navbar, Nav, Container, Button } from 'react-bootstrap';

export default function NavigationBar() {
  const navigate = useNavigate();
  const location = useLocation();
  const currentUser = JSON.parse(localStorage.getItem('currentUser'));

  const handleLogout = () => {
    localStorage.removeItem('currentUser');
    navigate('/');
  };

  return (
    <Navbar bg="light" expand="lg" className="shadow-sm">
      <Container>
        <Navbar.Brand 
          onClick={() => navigate('/')} 
          style={{ cursor: 'pointer', color: '#007bff' }}
        >
          Society Management
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          {currentUser ? (
            <>
              <Nav className="me-auto">
                <Nav.Link 
                  active={location.pathname === '/' || location.pathname === '/home'}
                  onClick={() => navigate('/home')}
                >
                  Home
                </Nav.Link>
                <Nav.Link 
                  active={location.pathname === '/complaints'}
                  onClick={() => navigate('/complaints')}
                >
                  Complaints
                </Nav.Link>
                <Nav.Link 
                  active={location.pathname === '/profile'}
                  onClick={() => navigate('/profile')}
                >
                  Profile
                </Nav.Link>
                <Nav.Link 
                  active={location.pathname === '/notices'}
                  onClick={() => navigate('/notices')}
                >
                  Notices
                </Nav.Link>
                <Nav.Link 
                  active={location.pathname === '/maintenance'}
                  onClick={() => navigate('/maintenance')}
                >
                  Maintenance
                </Nav.Link>
                <Nav.Link 
                  active={location.pathname === '/about'}
                  onClick={() => navigate('/about')}
                >
                  About
                </Nav.Link>
              </Nav>
              <Nav className="ms-auto">
                <span className="nav-link text-muted">
                  Welcome, {currentUser.username}
                </span>
                <Button 
                  variant="danger" 
                  onClick={handleLogout}
                  className="ms-2"
                >
                  Logout
                </Button>
              </Nav>
            </>
          ) : (
            <Nav className="ms-auto">
              <Nav.Link 
                active={location.pathname === '/' || location.pathname === '/home'}
                onClick={() => navigate('/')}
              >
                Home
              </Nav.Link>
              <Nav.Link 
                active={location.pathname === '/about'}
                onClick={() => navigate('/about')}
              >
                About
              </Nav.Link>
              <Nav.Link 
                active={location.pathname === '/login'}
                onClick={() => navigate('/login')}
              >
                Login
              </Nav.Link>
              <Nav.Link 
                active={location.pathname === '/signup'}
                onClick={() => navigate('/signup')}
              >
                Sign Up
              </Nav.Link>
              <Nav.Link 
                active={location.pathname === '/admin/login'}
                onClick={() => navigate('/admin/login')}
                className="nav-admin-btn"
              >
                Admin
              </Nav.Link>
            </Nav>
          )}
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
