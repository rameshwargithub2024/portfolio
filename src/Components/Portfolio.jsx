/**
 * Portfolio component
 *
 * Highlights some of  your creations. These can be designs, websites,
 * open source contributions, articles you've written and more.
 *
 * This is a great area for you to to continually add to and refine
 * as you continue to learn and create.
 */

import React from "react";

/**
 * Desk image
 *
 * Below is a sample desk image. Feel free to update this to an image of your choice,
 * updating below imageAltText to string that represents what you see in that image.
 *
 * Need an image? Check out https://unsplash.com to download a photo you
 * freely use on your site.
 */
import image from "../images/design-desk.jpeg";

const imageAltText = "desktop with books and laptop";

/**
 * Project list
 *
 * An array of objects that will be used to display for your project
 * links section. Below is a sample, update to reflect links you'd like to highlight.
 */
const projectList = [
  {
    title: "Shoppers Stop: Full-Featured Online Storefront 🎉",
    description:
      "Shoppers Stop is a responsive e-commerce web app enabling users to browse products, view details, manage carts, and experience seamless shopping with modern web technologies.",
    url: " https://rameshwargithub2024.github.io/ShoppersStop/",
  },
  {
    title: "Arya-AI Clone – An Interactive AI-Powered Web Application",
    description:
      "Gemini AI Clone is a responsive web application built with React.js, Node.js, and the Gemini API. It enables users to interact with AI through real-time prompts and responses, showcasing seamless integration of frontend and backend technologies.",
    url: "https://rameshwargithub2024.github.io/Arya-Ai/",
  },
  {
    title: "Css For Begineer",
    description:
      "A responsive web project built with HTML, CSS, and JavaScript. It demonstrates interactive features, dynamic logic, and modern styling to create a smooth, user-friendly, and visually appealing browsing experience",
    url: "https://rameshwargithub2024.github.io/CSS-Mini-Project/",
  },
  {
    title: "CodeCraft: Your Online Coding Mentor",
    description:
      "Interactive online coding platform offering beginner to advanced courses, real-time practice, projects, and mentorship to build strong programming skills.",
    url: "#",
  },
];

const Portfolio = () => {
  return (
    <section className="padding" id="portfolio">
      <h2 style={{ textAlign: "center" }}>Portfolio</h2>
      <div style={{ display: "flex", flexDirection: "row", paddingTop: "3rem" }}>
        <div style={{ maxWidth: "40%", alignSelf: "center" }}>
          <img
            src={image}
            style={{ height: "90%", width: "100%", objectFit: "cover" }}
            alt={imageAltText}
          />
        </div>
        <div className="container">
          {projectList.map((project) => (
            <div className="box" key={project.title}>
              <a href={project.url} target="_blank" rel="noopener noreferrer">
                <h3 style={{ flexBasis: "40px" }}>{project.title}</h3>
              </a>
              <p className="small">{project.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
