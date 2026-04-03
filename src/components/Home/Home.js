import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import homeLogo from "../../Assets/home-main.svg";
import avatar from "../../Assets/avatar.svg";
import Home2 from "./Home2";
import Type from "./Type";

function Home() {
  return (
    <section className="portfolio-page">
      <Container fluid className="home-section" id="home">
        <Container className="home-content hero-shell">
          <Row className="hero-grid align-items-center">
            <Col lg={6} className="home-header hero-copy">
              <div className="section-marker" aria-hidden="true" />
              <h1 style={{ paddingBottom: 15 }} className="heading">
                Hi There!{" "}
                <span className="wave" role="img" aria-labelledby="wave">
                  👋🏻
                </span>
              </h1>

              <h1 className="heading-name">
                I'm
                <strong className="main-name"> Kartik Patil</strong>
              </h1>

              <div className="hero-typewriter" style={{ padding: 50, textAlign: "left" }}>
                <Type />
              </div>
            </Col>

            <Col lg={6} className="hero-visual-col" style={{ paddingBottom: 20 }}>
              <div className="hero-visual-card">
                <div className="hero-orb hero-orb-one" aria-hidden="true" />
                <div className="hero-orb hero-orb-two" aria-hidden="true" />
                <div className="hero-frame">
                  <img
                    src={homeLogo}
                    alt="home pic"
                    className="img-fluid hero-main-image"
                    style={{ maxHeight: "450px" }}
                  />
                </div>
                <div className="hero-avatar-shell">
                  <img src={avatar} alt="avatar" className="hero-avatar-image img-fluid" />
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </Container>
      <Home2 />
    </section>
  );
}

export default Home;
