// src/pages/Home.jsx
import React from 'react';
import { Container, Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const navigate = useNavigate();

  return (
    <Container className="mt-5 text-center">
      <h1 className="mb-4">Welcome to Worst Possible E-Commerce Store Ever!</h1>
      <p className="lead">Insert Text Here</p>
      <Button
        variant="primary"
        size="lg"
        className="mt-3"
        onClick={() => navigate('/products')}
      >
        View Products
      </Button>
    </Container>
  );
};

export default Home;