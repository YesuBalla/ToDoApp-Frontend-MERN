import React, { useState } from "react";
import axios from "axios";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import Col from "react-bootstrap/Col";
import FloatingLabel from "react-bootstrap/FloatingLabel";
import Form from "react-bootstrap/Form";
import Row from "react-bootstrap/Row";
import Spinner from "react-bootstrap/Spinner";

export default function SignUpModal(props) {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordR, setPasswordR] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleClose = () => {
    setError("");
    setFirstName("");
    setLastName("");
    setEmail("");
    setPassword("");
    setPasswordR("");
    setLoading(false);
    props.onHide();
  };

  const handleSignUp = async (e) => {
    e.preventDefault();
    if (password !== passwordR) {
      setError("Passwords do not match");
      return;
    }

    const signUpData = { firstName, lastName, email, password };
    setLoading(true);

    try {
      const url = "https://todoapp-backend-mern.onrender.com/user/signup";
      const response = await axios.post(url, signUpData);
      console.log("Sign-up success:", response.data.message);

      handleClose();
    } catch (error) {
      console.error("Error occurred during sign up:", error);
      if (error.response) {
        setError(error.response.data.message);
      } else {
        setError("Sign-up failed. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      {...props}
      onHide={handleClose}
      size="lg"
      aria-labelledby="modal-signup"
      centered
    >
      <form onSubmit={handleSignUp}>
        <Modal.Header closeButton>
          <Modal.Title id="modal-signup">Register here!</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Row className="g-2 mb-3">
            <Col md>
              <FloatingLabel controlId="firstName" label="First Name">
                <Form.Control
                  type="text"
                  placeholder="First Name"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  required
                />
              </FloatingLabel>
            </Col>
            <Col md>
              <FloatingLabel controlId="lastName" label="Last Name">
                <Form.Control
                  type="text"
                  placeholder="Last Name"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  required
                />
              </FloatingLabel>
            </Col>
          </Row>
          <FloatingLabel controlId="floatingInput" label="Email address" className="mb-3">
            <Form.Control
              type="email"
              placeholder="name@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </FloatingLabel>
          <FloatingLabel controlId="floatingPassword" label="Password" className="mb-3">
            <Form.Control
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </FloatingLabel>
          <FloatingLabel controlId="floatingPasswordR" label="Repeat Password" className="mb-3">
            <Form.Control
              type="password"
              placeholder="Repeat Password"
              value={passwordR}
              onChange={(e) => setPasswordR(e.target.value)}
              required
            />
          </FloatingLabel>
          {error && <div className="error_msg text-danger">{error}</div>}
        </Modal.Body>
        <Modal.Footer>
          <Button type="submit" disabled={loading}>
            {loading ? (
              <>
                <Spinner animation="border" size="sm" /> Signing Up...
              </>
            ) : (
              "Sign Up"
            )}
          </Button>
          <Button onClick={handleClose} disabled={loading}>Close</Button>
        </Modal.Footer>
      </form>
    </Modal>
  );
}
