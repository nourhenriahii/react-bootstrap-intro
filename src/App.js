import React, { Fragment } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import Navbar from "react-bootstrap/Navbar";
import Nav from "react-bootstrap/Nav";
import Container from "react-bootstrap/Container";
import Card from "react-bootstrap/Card";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";

function App() {
  return (
    <Fragment>
      <div className="App">
        {/* Navbar */}
        <Navbar bg="dark" variant="dark" expand="lg">
          <Container>
            <Navbar.Brand href="#home">My First React App</Navbar.Brand>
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

        {/* Heading */}
        <Container className="mt-4">
          <h1 className="text-center mb-4">Welcome to My First React App</h1>

          {/* Cards */}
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
        </Container>
      </div>
    </Fragment>
  );
}

export default App;
