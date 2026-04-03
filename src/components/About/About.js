import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import Github from "./Github";
import Techstack from "./Techstack";
import Aboutcard from "./AboutCard";
import laptopImg from "../../Assets/about.png";
import Toolstack from "./Toolstack";

function About() {
  return (
    <Container fluid className="about-section">
      <Container className="section-shell">
        <Row className="about-top-grid align-items-center">
          <Col lg={7} className="about-copy-column">
            <div className="section-label">About</div>
            <h1 className="section-title about-title">
              Know Who <strong className="purple">I'm</strong>
            </h1>
            <Aboutcard />
          </Col>
          <Col lg={5} className="about-img about-hero-column">
            <div className="about-hero-frame">
              <div className="about-hero-glow" aria-hidden="true" />
              <img src={laptopImg} alt="about" className="img-fluid about-hero-image" />
            </div>
          </Col>
        </Row>

        <div className="section-divider" aria-hidden="true" />

        <div className="section-block">
          <h1 className="section-title">
            Professional <strong className="purple">Skillset </strong>
          </h1>
          <Techstack />
        </div>

        <div className="section-block">
          <h1 className="section-title">
            <strong className="purple">Tools</strong> I use
          </h1>
          <Toolstack />
        </div>

        <Github />
      </Container>
    </Container>
  );
}

export default About;
