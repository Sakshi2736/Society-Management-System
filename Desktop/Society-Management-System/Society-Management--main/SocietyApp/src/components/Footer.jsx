import React from 'react';
import { Container } from 'react-bootstrap';

export default function Footer() {
  return (
    <footer className="footer bg-dark text-white text-center py-3 mt-5">
      <Container>
        <p className="mb-0">&copy; {new Date().getFullYear()} Society Management System. All rights reserved.</p>
      </Container>
    </footer>
  );
}
