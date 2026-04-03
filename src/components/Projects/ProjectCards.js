import React from "react";
import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import { CgWebsite } from "react-icons/cg";
import { BsGithub } from "react-icons/bs";

function ProjectCards(props) {
  return (
    <Card className="project-card-view glass-card project-card-shell">
      <div className="project-card-media">
        <div className="project-card-media-glow" aria-hidden="true" />
        <Card.Img variant="top" src={props.imgPath} alt="card-img" className="project-card-image" />
      </div>
      <Card.Body className="project-card-body">
        <div className="project-card-topline" aria-hidden="true" />
        <Card.Title className="project-card-title">{props.title}</Card.Title>
        <Card.Text className="project-card-text" style={{ textAlign: "justify" }}>
          {props.description}
        </Card.Text>
        <div className="project-card-actions">
          <Button
            variant="primary"
            href={props.ghLink}
            target="_blank"
            rel="noopener noreferrer"
          >
            <BsGithub /> &nbsp;
            {props.isBlog ? "Blog" : "GitHub"}
          </Button>

          {!props.isBlog && props.demoLink && (
            <Button
              variant="primary"
              href={props.demoLink}
              target="_blank"
              rel="noopener noreferrer"
            >
              <CgWebsite /> &nbsp;
              {"Demo"}
            </Button>
          )}
        </div>
      </Card.Body>
    </Card>
  );
}
export default ProjectCards;
