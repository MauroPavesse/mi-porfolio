import React from "react";

interface ProjectProps {
  title: string;
  children: React.ReactNode;
}

const Section: React.FC<ProjectProps> = ({
    title,
    children,
}) => {
    return (
        <div className="section">
            <h2>{title}</h2>
            {children}
        </div>
    )
};

export default Section;