import React from "react";
import GitHubCalendar from "react-github-calendar";
import { Row } from "react-bootstrap";

function Github() {
  return (
    <Row className="github-row" style={{ justifyContent: "center", paddingBottom: "10px" }}>
      <div className="glass-card github-card">
        <h1 className="project-heading" style={{ paddingBottom: "20px" }}>
          Days I <strong className="purple">Code</strong>
        </h1>
        <GitHubCalendar
          username="Kartik-Patil"
          blockSize={15}
          blockMargin={5}
          color="#4cc5ff"
          fontSize={16}
        />
      </div>
    </Row>
  );
}

export default Github;
