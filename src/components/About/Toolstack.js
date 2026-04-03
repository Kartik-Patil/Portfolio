import React from "react";
import { Col, Row } from "react-bootstrap";
import {
  SiVisualstudiocode,
  SiPostman,
  SiGooglecolab,
  SiVercel,
  SiWindows11,
} from "react-icons/si";

function Toolstack() {
  return (
    <Row className="icon-grid" style={{ justifyContent: "center", paddingBottom: "50px" }}>
      <Col xs={6} sm={4} md={3} lg={2} className="tech-icons">
        <SiWindows11 />
      </Col>
      <Col xs={6} sm={4} md={3} lg={2} className="tech-icons">
        <SiVisualstudiocode />
      </Col>
      <Col xs={6} sm={4} md={3} lg={2} className="tech-icons">
        <SiPostman />
      </Col>
      <Col xs={6} sm={4} md={3} lg={2} className="tech-icons">
        <SiGooglecolab />
      </Col>
      <Col xs={6} sm={4} md={3} lg={2} className="tech-icons">
        <SiVercel />
      </Col>
    </Row>
  );
}

export default Toolstack;
