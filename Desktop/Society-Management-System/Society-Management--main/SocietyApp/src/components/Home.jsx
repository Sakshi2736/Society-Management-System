import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import './Home.css';

export default function Home() {
  const navigate = useNavigate();
  const currentUser = JSON.parse(localStorage.getItem('currentUser'));

  return (
    <div className="home-background">
      <Container className="py-5 home-content">
        {currentUser ? (
          // Authenticated user view
          <>
            <h1 className="text-center mb-5">Welcome to Society Management</h1>
            
            <Row className="g-4">
              <Col md={6} lg={3}>
                <Card className="h-100 shadow-sm hover-card" onClick={() => navigate('/complaints')}>
                  <Card.Body>
                    <Card.Title>File Complaint</Card.Title>
                    <Card.Text>
                      Submit a new complaint or view existing ones
                    </Card.Text>
                  </Card.Body>
                </Card>
              </Col>

              <Col md={6} lg={3}>
                <Card className="h-100 shadow-sm hover-card" onClick={() => navigate('/profile')}>
                  <Card.Body>
                    <Card.Title>My Profile</Card.Title>
                    <Card.Text>
                      View and update your profile information
                    </Card.Text>
                  </Card.Body>
                </Card>
              </Col>

              <Col md={6} lg={3}>
                <Card className="h-100 shadow-sm hover-card" onClick={() => navigate('/notices')}>
                  <Card.Body>
                    <Card.Title>Notices</Card.Title>
                    <Card.Text>
                      View important society notices and announcements
                    </Card.Text>
                  </Card.Body>
                </Card>
              </Col>

              <Col md={6} lg={3}>
                <Card className="h-100 shadow-sm hover-card" onClick={() => navigate('/maintenance')}>
                  <Card.Body>
                    <Card.Title>Maintenance</Card.Title>
                    <Card.Text>
                      Pay maintenance and view payment history
                    </Card.Text>
                  </Card.Body>
                </Card>
              </Col>
            </Row>

            {/* About Section */}
            <Row className="mt-5">
              <Col>
                <Card className="about-section">
                  <Card.Body>
                    <h2 className="text-center mb-4">About Our Society</h2>
                    <Row>
                      <Col md={6}>
                        <h4>Our Mission</h4>
                        <p>We strive to create a harmonious living environment where residents can enjoy a high quality of life through efficient management and community engagement.</p>
                        
                        <h4>Our Vision</h4>
                        <p>To be the most preferred residential society known for its excellent amenities, security, and community living standards.</p>
                      </Col>
                      <Col md={6}>
                        <h4>Key Features</h4>
                        <ul className="feature-list">
                          <li>24/7 Security Surveillance</li>
                          <li>Well-maintained Gardens</li>
                          <li>Modern Fitness Center</li>
                          <li>Swimming Pool</li>
                          <li>Children's Play Area</li>
                          <li>Community Hall</li>
                        </ul>
                      </Col>
                    </Row>
                  </Card.Body>
                </Card>
              </Col>
            </Row>
          </>
        ) : (
          // Unauthenticated user view
          <div className="text-center">
            <h1 className="display-4 mb-4">Welcome to Society Management System</h1>
            <p className="lead mb-5">
              Your one-stop solution for managing society affairs, complaints, and maintenance.
            </p>
            
            <div className="d-flex justify-content-center gap-3 mb-5">
              <Button 
                variant="primary" 
                size="lg"
                onClick={() => navigate('/login')}
              >
                Login
              </Button>
              <Button 
                variant="outline-primary" 
                size="lg"
                onClick={() => navigate('/signup')}
              >
                Sign Up
              </Button>
            </div>

            <Row className="g-4 justify-content-center mb-5">
              <Col md={4}>
                <Card className="h-100 shadow-sm">
                  <Card.Body>
                    <Card.Title>File Complaints</Card.Title>
                    <Card.Text>
                      Easily submit and track your complaints
                    </Card.Text>
                  </Card.Body>
                </Card>
              </Col>
              <Col md={4}>
                <Card className="h-100 shadow-sm">
                  <Card.Body>
                    <Card.Title>View Notices</Card.Title>
                    <Card.Text>
                      Stay updated with society announcements
                    </Card.Text>
                  </Card.Body>
                </Card>
              </Col>
              <Col md={4}>
                <Card className="h-100 shadow-sm">
                  <Card.Body>
                    <Card.Title>Pay Maintenance</Card.Title>
                    <Card.Text>
                      Manage your maintenance payments online
                    </Card.Text>
                  </Card.Body>
                </Card>
              </Col>
            </Row>

            {/* About Section */}
            <Row className="mt-5">
              <Col>
                <Card className="about-section">
                  <Card.Body>
                    <h2 className="text-center mb-4">About Our Society</h2>
                    <Row>
                      <Col md={6}>
                        <h4>Our Mission</h4>
                        <p>We strive to create a harmonious living environment where residents can enjoy a high quality of life through efficient management and community engagement.</p>
                        
                        <h4>Our Vision</h4>
                        <p>To be the most preferred residential society known for its excellent amenities, security, and community living standards.</p>
                      </Col>
                      <Col md={6}>
                        <h4>Key Features</h4>
                        <ul className="feature-list">
                          <li>24/7 Security Surveillance</li>
                          <li>Well-maintained Gardens</li>
                          <li>Modern Fitness Center</li>
                          <li>Swimming Pool</li>
                          <li>Children's Play Area</li>
                          <li>Community Hall</li>
                        </ul>
                      </Col>
                    </Row>
                  </Card.Body>
                </Card>
              </Col>
            </Row>
          </div>
        )}
      </Container>
    </div>
  );
} 