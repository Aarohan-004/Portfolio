import React from "react";
import { Container, Row, Col, Button } from "react-bootstrap";
import { Data } from "./data";
const Front = () => {
  return (
    <div
      style={{
        backgroundColor: "#4060f3ff",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
      }}
      className="text-white py-5"
    >
      <Container fluid className="px-5">
        <Row className="align-items-center py-4 mx-0">
          <Col md={4} className="text-center mb-4">
            <img
              src={Data.image.url}
              alt={Data.image.alt}
              className="rounded-circle border border-4 border-white shadow"
              style={{ width: "180px", height: "180px", objectFit: "cover" }}
            />
          </Col>

          <Col md={8}>
            <h1 style={{ color: "#d2e6ba" }} className="display-4 fw-bold mb-2">
              {Data.name}
            </h1>
            <h2 className="h3 mb-4">{Data.bio}</h2>
            <p className="lead mb-4">{Data.headline} </p>

            <div className="d-flex gap-3 mb-4">
              <Button variant="warning" size="lg">
                View Projects
              </Button>
              <Button variant="outline-light" size="lg">
                Download CV
              </Button>
            </div>

            <div className="d-flex gap-3">
              <a href={Data.sociallinks.github} className="text-white fs-4">
                <i className="bi bi-github me-2 fs-1"></i>
              </a>
              <a href={Data.sociallinks.linkedin} className="text-white fs-4">
                <i className="bi bi-linkedin fs-1"></i>
              </a>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Front;
