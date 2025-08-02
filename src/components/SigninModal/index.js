import React, { useState } from "react";
import axios from "axios";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import FloatingLabel from "react-bootstrap/FloatingLabel";
import Form from "react-bootstrap/Form";
import Spinner from "react-bootstrap/Spinner";

export default function SignInModal(props) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleClose = () => {
    setError("");
    setEmail("");
    setPassword("");
    setLoading(false);
    props.onHide();
  };

  const handleSignIn = async (e) => {
    e.preventDefault();
    setLoading(true);

    const signInData = { email, password };

    try {
      const url = "https://todoapp-backend-mern.onrender.com/user/signin";
      const response = await axios.post(url, signInData);

      const { token, firstName, lastName, email: userEmail } = response.data.data;
      localStorage.setItem("token", token);
      localStorage.setItem("firstName", firstName);
      localStorage.setItem("lastName", lastName);
      localStorage.setItem("email", userEmail);

      handleClose();
      window.location.reload();
    } catch (error) {
      console.error("Error occurred during sign in:", error);
      if (error.response) {
        setError(error.response.data.message);
      } else {
        setError("Sign-in failed. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal {...props} onHide={handleClose} size="lg" aria-labelledby="modal-signin" centered>
      <form onSubmit={handleSignIn}>
        <Modal.Header closeButton>
          <Modal.Title id="modal-signin">Sign In</Modal.Title>
        </Modal.Header>
        <Modal.Body>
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
          {error && <div className="error_msg text-danger">{error}</div>}
        </Modal.Body>
        <Modal.Footer>
          <Button type="submit" disabled={loading}>
            {loading ? (
              <>
                <Spinner animation="border" size="sm" /> Signing In...
              </>
            ) : (
              "Sign In"
            )}
          </Button>
          <Button onClick={handleClose} disabled={loading}>Close</Button>
        </Modal.Footer>
      </form>
    </Modal>
  );
}
