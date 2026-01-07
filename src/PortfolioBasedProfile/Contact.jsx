import React from 'react';
import { Card, Button } from 'react-bootstrap';

const Contact = () => {
  return (
    <Card className="shadow-sm h-100">
      <Card.Body className="p-4 text-center">
        <h3 className="h4 fw-bold mb-3">Contact Info</h3>

        <div className="mb-3">
          <strong>Email:</strong>
          <p className="text-muted mb-0">shakyaaarohan@gmail.com</p>
        </div>

        <div className="mb-3">
          <strong>Phone:</strong>
          <p className="text-muted mb-0">+977 9847692864</p>
        </div>

        <div className="mb-4">
          <strong>Location:</strong>
          <p className="text-muted mb-0">Lalitpur, Nepal</p>
        </div>

        <Button variant="primary" className="w-100">
          Contact Me
        </Button>
      </Card.Body>
    </Card>
  );
};

export default Contact;