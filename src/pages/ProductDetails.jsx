// src/pages/ProductDetails.jsx
import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Container, Row, Col, Image, Button, Spinner, Alert, Modal } from 'react-bootstrap';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showConfirm, setShowConfirm] = useState(false);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    setLoading(true);
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then(res => {
        if (!res.ok) throw new Error('Failed to fetch product');
        return res.json();
      })
      .then(data => {
        setProduct(data);
        setError(null);
      })
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  const handleDelete = () => {
    setDeleting(true);
    fetch(`https://fakestoreapi.com/products/${id}`, { method: 'DELETE' })
      .then(res => {
        if (!res.ok) throw new Error('Failed to delete product');
        return res.json();
      })
      .then(() => {
        setDeleting(false);
        setShowConfirm(false);
        navigate('/products');
      })
      .catch(err => {
        setDeleting(false);
        setShowConfirm(false);
        alert('Error deleting product: ' + err.message);
      });
  };

  if (loading) {
    return (
      <Container className="text-center mt-5">
        <Spinner animation="border" role="status" />
      </Container>
    );
  }

  if (error) {
    return (
      <Container className="mt-5">
        <Alert variant="danger">{error}</Alert>
      </Container>
    );
  }

  if (!product) {
    return null;
  }

  return (
    <Container className="mt-4">
      <Row>
        <Col md={5} className="text-center">
          <Image src={product.image} alt={product.title} fluid style={{ maxHeight: '400px', objectFit: 'contain' }} />
        </Col>
        <Col md={7}>
          <h2>{product.title}</h2>
          <p className="text-muted fst-italic">{product.category}</p>
          <h4 className="text-primary">${product.price}</h4>
          <p>{product.description}</p>
          <div className="d-flex gap-2">
            <Button variant="success" onClick={() => alert('Add to Cart functionality coming soon!')}>
              Add to Cart
            </Button>
            <Button variant="danger" onClick={() => setShowConfirm(true)}>
              Delete Product
            </Button>
          </div>
        </Col>
      </Row>

      {/* Delete Confirmation Modal */}
      <Modal show={showConfirm} onHide={() => setShowConfirm(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Confirm Deletion</Modal.Title>
        </Modal.Header>
        <Modal.Body>Are you sure you want to delete this product?</Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowConfirm(false)}>
            Cancel
          </Button>
          <Button variant="danger" onClick={handleDelete} disabled={deleting}>
            {deleting ? 'Deleting...' : 'Delete'}
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
};

export default ProductDetails;