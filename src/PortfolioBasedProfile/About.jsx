import React from "react";
import { Row, Col, Card, Container } from "react-bootstrap";
import Contact from "./Contact";
import { Data } from "./data";
const About = () => {
  return (
    <>
      <Row className="g-4 mx-0 ">
        <Col lg={3}>
          <Contact />
        </Col>

        <Col lg={9}>
          <Card className="shadow-sm mb-4 h-100">
            <Card.Body className="p-5 text-center">
              <h3 className="h3 fw-bold mb-3 text-center mt-3 ">About Me</h3>
              <p className="text-muted">{Data.about.one}</p>
              <p className="text-muted">{Data.about.two}</p>
            </Card.Body>
          </Card>
        </Col>
        <h3 className="h2 fw-bold mb-3 text-center mt-5">Education</h3>
        {Data.education.map((x, i) => (
          <Col md={12} key={i}>
            <Card className="shadow-sm border-0 border-start border-4 border-primary mb-4">
              <Card.Body className="p-4">
                <div className="d-flex justify-content-between align-items-start flex-wrap mb-3 gap-3">
                  <div className="col-4 flex-grow-">
                    <h3 className="h4 fw-bold mb-2 text-dark">{x.degree}</h3>
                    <p className="text-primary fw-semibold fs-6 mb-0">
                      {x.institution}
                    </p>
                    <p className="text-muted fw-semibold fs-6 mb-0">
                      {x.location}
                    </p>
                  </div>
                  <div>
                    <span className="badge bg-primary bg-opacity-10 text-primary fs-6 fw-semibold px-3 py-2 rounded-pill">
                      {x.time}
                    </span>
                  </div>
                </div>
              </Card.Body>
            </Card>
          </Col>
        ))}
        <h3 className="h2 fw-bold mb-3 text-center mt-5">Experience</h3>

        <Col md={12}>
          <Card className="shadow-sm border-0 border-start border-4 border-warning mb-4">
            <Card.Body className="p-4">
              <div className="d-flex justify-content-between align-items-start flex-wrap mb-3 gap-3">
                <div className="col-4 flex-grow-">
                  <h3 className="h4 fw-bold mb-2 text-dark">
                    {Data.experience.title}
                  </h3>
                  <p className="text-warning fw-semibold fs-6 mb-0">
                    {Data.experience.company}
                  </p>
                </div>
                <div>
                  <span className="badge bg-warning bg-opacity-10 text-warning fs-6 fw-semibold px-3 py-2 rounded-pill">
                    {Data.experience.time}
                  </span>
                </div>
              </div>
            </Card.Body>
          </Card>
        </Col>
        <Col>
          <Card className="shadow-sm mt-5">
            <Card.Body className="p-4">
              <h3 className="h4 fw-bold mb-4">Skills</h3>

              <div className="d-flex flex-wrap gap-2">
                {Data.skills.map((item, index) =>
                  item.color === "custom" ? (
                    <button
                      key={index}
                      className="btn"
                      style={{
                        backgroundColor: item.customColor,
                        color: "white",
                      }}
                    >
                      {item.name}
                    </button>
                  ) : (
                    <button key={index} className={`btn btn-${item.color}`}>
                      {item.name}
                    </button>
                  )
                )}
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
      
    </>
  );
};

export default About;
