import React, { useState } from "react";
import "./ProjectCard.css";

interface ProjectProps {
  title: string;
  description: string;
  imageUrls: string[];
  projectUrl?: string;
  projectDemo?: string;
}

const ProjectCard: React.FC<ProjectProps> = ({
  title,
  description,
  imageUrls,
  projectUrl,
  projectDemo,
}) => {
  const [currentImage, setCurrentImage] = useState(0);

  const nextImage = () => {
    setCurrentImage((prev) => (prev + 1) % imageUrls.length);
  };

  const prevImage = () => {
    setCurrentImage((prev) => (prev - 1 + imageUrls.length) % imageUrls.length);
  };

  return (
    <div className="project-card">
      <div className="image-slider">
        <img src={imageUrls[currentImage]} alt={`${title} screenshot`} />
        {imageUrls.length > 1 && (
          <>
            <button className="prev" onClick={prevImage}>❮</button>
            <button className="next" onClick={nextImage}>❯</button>
          </>
        )}
      </div>

      <div className="project-card-details">
        <h3>{title}</h3>
        <p>{description}</p>
        <div className="project-card-details-links">
          {projectUrl && (
            <a href={projectUrl} target="_blank" rel="noopener noreferrer">
              Ver Proyecto
            </a>
          )}
          {projectDemo && (
            <a href={projectDemo} target="_blank" rel="noopener noreferrer">
              Demo
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
