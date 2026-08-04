// Import React and the Fragment component
// Fragment lets us group multiple elements without adding an extra node to the DOM
import React, { Fragment, useState } from 'react';

// Import Bootstrap's base CSS so react-bootstrap components are styled correctly
import 'bootstrap/dist/css/bootstrap.min.css';

// Import the individual react-bootstrap components we need
import Navbar from 'react-bootstrap/Navbar';
import Nav from 'react-bootstrap/Nav';
import Container from 'react-bootstrap/Container';
import Card from 'react-bootstrap/Card';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';

function App() {
  // Local state to store the values typed in the contact form
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  // Updates formData whenever the user types in an input field
  // The [e.target.name] syntax lets one function handle every field
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Runs when the form is submitted
  const handleSubmit = (e) => {
    e.preventDefault(); // Prevent the page from reloading
    console.log('Form submitted:', formData);
    alert(`Thanks ${formData.name || 'there'}, your message was received!`);
  };

  return (
    // Fragment: groups everything below without adding an extra wrapping <div>
    <Fragment>
      {/* Main wrapper div required by the checkpoint instructions */}
      <div className="App">

        {/* ----------- Navbar section ----------- */}
        <Navbar bg="dark" variant="dark" expand="lg">
          <Container>
            <Navbar.Brand href="#home">My React App</Navbar.Brand>
            <Navbar.Toggle aria-controls="basic-navbar-nav" />
            <Navbar.Collapse id="basic-navbar-nav">
              <Nav className="me-auto">
                <Nav.Link href="#home">Home</Nav.Link>
                <Nav.Link href="#about">About</Nav.Link>
                <Nav.Link href="#contact">Contact</Nav.Link>
              </Nav>
            </Navbar.Collapse>
          </Container>
        </Navbar>

        <Container className="mt-4">

          {/* ----------- Heading section ----------- */}
          <h1 className="text-center mb-4">Welcome to My React App</h1>

          {/* ----------- Cards section (3 cards using react-bootstrap Card) ----------- */}
          <Row>
            <Col md={4} className="mb-4">
              <Card>
                <Card.Img
                  variant="top"
                  src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop"
                  alt="Mountain landscape"
                />
                <Card.Body>
                  <Card.Title>Mountains</Card.Title>
                  <Card.Text>
                    A breathtaking view of mountain peaks at sunrise.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>

            <Col md={4} className="mb-4">
              <Card>
                <Card.Img
                  variant="top"
                  src="https://images.unsplash.com/photo-1444723121867-7a241cacace9?w=600&h=400&fit=crop"
                  alt="City skyline"
                />
                <Card.Body>
                  <Card.Title>City Skyline</Card.Title>
                  <Card.Text>
                    A vibrant city skyline glowing at sunset.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>

            <Col md={4} className="mb-4">
              <Card>
                <Card.Img
                  variant="top"
                  src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&h=400&fit=crop"
                  alt="Tropical beach"
                />
                <Card.Body>
                  <Card.Title>Tropical Beach</Card.Title>
                  <Card.Text>
                    A peaceful beach with turquoise ocean waters.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
          </Row>

          {/* ----------- Form section (react-bootstrap Form) ----------- */}
          <Row className="justify-content-center mt-5 mb-5">
            <Col md={6}>
              <h2 className="text-center mb-3">Contact Us</h2>

              {/* onSubmit runs handleSubmit when the user clicks the submit button */}
              <Form onSubmit={handleSubmit}>

                {/* Name field */}
                <Form.Group className="mb-3" controlId="formName">
                  <Form.Label>Name</Form.Label>
                  <Form.Control
                    type="text"
                    name="name"
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>

                {/* Email field */}
                <Form.Group className="mb-3" controlId="formEmail">
                  <Form.Label>Email address</Form.Label>
                  <Form.Control
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>

                {/* Message field */}
                <Form.Group className="mb-3" controlId="formMessage">
                  <Form.Label>Message</Form.Label>
                  <Form.Control
                    as="textarea"
                    name="message"
                    rows={3}
                    placeholder="Write your message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>

                <div className="text-center">
                  <Button variant="primary" type="submit">
                    Submit
                  </Button>
                </div>
              </Form>
            </Col>
          </Row>
        </Container>
      </div>
    </Fragment>
  );
}

export default App;
