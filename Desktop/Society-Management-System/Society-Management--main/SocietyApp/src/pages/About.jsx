import React from 'react';
import { Container } from 'react-bootstrap';
import { FaLinkedin, FaGithub, FaTwitter, FaShieldAlt, FaUsers, FaHome, FaTools, FaBell } from 'react-icons/fa';
import './About.css';

const About = () => {
  const features = [
    {
      icon: <FaShieldAlt />,
      title: '24/7 Security',
      description: 'Round-the-clock security surveillance and monitoring for your safety.'
    },
    {
      icon: <FaUsers />,
      title: 'Community Living',
      description: 'Foster a sense of community through various social activities and events.'
    },
    {
      icon: <FaHome />,
      title: 'Modern Amenities',
      description: 'State-of-the-art facilities including swimming pool and fitness center.'
    },
    {
      icon: <FaTools />,
      title: 'Maintenance',
      description: 'Regular maintenance and upkeep of all common areas and facilities.'
    },
    {
      icon: <FaBell />,
      title: 'Quick Response',
      description: 'Efficient handling of complaints and maintenance requests.'
    }
  ];

  return (
    <div className="about-page">
      <Container>
        {/* Header Section */}
        <div className="about-header">
          <div className="about-header-overlay">
            <h1>About Our Society</h1>
            <p>
              Welcome to our modern residential society, where comfort meets community living.
              We strive to provide the best living experience for all our residents.
            </p>
          </div>
        </div>

        {/* About Section */}
        <div className="about-section">
          <h2>Our Story</h2>
          <div className="about-content">
            <p>
              Founded with a vision to create a harmonious living environment, our society
              has grown into a vibrant community of diverse residents. We believe in
              maintaining high standards of living while fostering a sense of belonging
              among our residents.
            </p>
            <p>
              Our commitment to excellence is reflected in our well-maintained facilities,
              efficient management, and the warm, welcoming atmosphere that makes our
              society a perfect place to call home.
            </p>
          </div>
        </div>

        {/* Features Section */}
        <div className="features-section">
          <h2>Our Features</h2>
          <div className="features-grid">
            {features.map((feature, index) => (
              <div key={index} className="feature-card">
                <div className="feature-icon">{feature.icon}</div>
                <h3 className="feature-title">{feature.title}</h3>
                <p className="feature-description">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </div>
  );
};

export default About;
