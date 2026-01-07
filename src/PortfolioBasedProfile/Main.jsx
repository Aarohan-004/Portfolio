import React from "react";
import { Container } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import About from "./About";
import Front from "./Front";
import { Footer } from "./Footer";

const Main = () => {
  return (
    <>
      <div className="bg-light min-vw-100 ">
        <nav class="bg-transparent backdrop-blur-sm fixed w-full z-50"></nav>
        <Front />
        <Container fluid className="py-5 px-4">
          <About />
        </Container>
      </div>
      <Footer />
    </>
  );
};

export default Main;
