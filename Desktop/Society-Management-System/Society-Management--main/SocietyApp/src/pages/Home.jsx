import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import './Home.css';

import mainimg1 from '../assets/mainimg1.avif';
import mainimg2 from '../assets/mainimg2.avif';

import cleaningImg from '../assets/cleaning.png';
import securityImg from '../assets/security.png';
import accountsImg from '../assets/accounts.png';
import noticesImg from '../assets/gym.png';
import billingImg from '../assets/maintainance.png';
import galleryImg from '../assets/payroll.png';
import video1 from '../assets/video1.mp4';

const texts = [
  {
    title: 'Smarter Living for Modern Societies',
    desc: 'Manage your society effortlessly with our complete, cloud-based solution.',
    img: mainimg1,
  },
  {
    title: 'Connected Communities, Simplified Living',
    desc: 'Empower your society with seamless communication and smart tools.',
    img: mainimg2,
  },
  {
    title: 'Effortless Management, Happy Residents',
    desc: 'Streamline daily tasks and enhance community satisfaction.',
    img: mainimg1,
  },
  {
    title: 'Digital Solutions for Real Communities',
    desc: 'Bring modern technology to traditional housing societies.',
    img: mainimg2,
  },
];

export default function Home() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [fade, setFade] = useState(true);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [visible, setVisible] = useState([false, false, false, false]);
  const currentUser = JSON.parse(localStorage.getItem('currentUser'));

  const toggleVisibility = (index) => {
    const newVisible = [...visible];
    newVisible[index] = !newVisible[index];
    setVisible(newVisible);
  };

  useEffect(() => {
    const testimonialTimer = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % 3);
    }, 6000);
    return () => clearInterval(testimonialTimer);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setFade(false);
      setTimeout(() => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % texts.length);
        setFade(true);
      }, 500);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const { title, desc, img } = texts[currentIndex];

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
          </>
        ) : (
          // Unauthenticated user view
          <div className="text-center">
            <div className={`hero-section ${fade ? 'fade-in' : 'fade-out'}`}>
              <h1 className="display-4 mb-4">{title}</h1>
              <p className="lead mb-5">
                {desc}
              </p>
            </div>

            <Row className="g-4 justify-content-center mb-5">
              <Col md={4}>
                <Card className="h-100 shadow-sm feature-card">
                  <Card.Body>
                    <img src={cleaningImg} alt="Cleaning" className="feature-icon" />
                    <Card.Title>File Complaints</Card.Title>
                    <Card.Text>
                      Easily submit and track your complaints
                    </Card.Text>
                  </Card.Body>
                </Card>
              </Col>
              <Col md={4}>
                <Card className="h-100 shadow-sm feature-card">
                  <Card.Body>
                    <img src={noticesImg} alt="Notices" className="feature-icon" />
                    <Card.Title>View Notices</Card.Title>
                    <Card.Text>
                      Stay updated with society announcements
                    </Card.Text>
                  </Card.Body>
                </Card>
              </Col>
              <Col md={4}>
                <Card className="h-100 shadow-sm feature-card">
                  <Card.Body>
                    <img src={accountsImg} alt="Accounts" className="feature-icon" />
                    <Card.Title>Pay Maintenance</Card.Title>
                    <Card.Text>
                      Manage your maintenance payments online
                    </Card.Text>
                  </Card.Body>
                </Card>
              </Col>
            </Row>
          </div>
        )}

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
      </Container>
    </div>
  );
}
