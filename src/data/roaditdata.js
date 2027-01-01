// Language-neutral site data. All copy lives in src/i18n/translations.js.
import projectBackend from "../assets/photos/project-backend.jpg";
import projectFrontend from "../assets/photos/project-frontend.jpg";
import projectIntegrations from "../assets/photos/project-integrations.jpg";
import projectCloud from "../assets/photos/project-cloud.jpg";

// Navbar order follows the page order.
export const NavLinks = [
  { id: "about", href: "#about" },
  { id: "work", href: "#work" },
  { id: "service", href: "#service" },
  { id: "contact", href: "#contact" },
];

export const Company = {
  name: "RoadIT",
  legalName: "RoadIT LTD.",
  email: "aziz@roadit.eu",
  inquirySubject: "RoadIT project inquiry",
};

// Opens a new email to RoadIT in the visitor's mail app.
export const mailtoHref = `mailto:${Company.email}?subject=${encodeURIComponent(
  Company.inquirySubject,
)}`;

export const TechStack = [
  "Laravel",
  "Symfony",
  "React",
  "Vue 3",
  "TypeScript",
  "Docker",
  "PostgreSQL",
];

// Service areas from roadit.eu, in display order.
export const Services = [
  { id: "backend" },
  { id: "frontend" },
  { id: "integrations" },
  { id: "cloud" },
];

export const Projects = [
  { id: "backend", image: projectBackend, tags: ["PHP", "Laravel", "API"] },
  { id: "frontend", image: projectFrontend, tags: ["Vue", "React", "TS"] },
  { id: "integrations", image: projectIntegrations, tags: ["REST", "GraphQL"] },
  { id: "cloud", image: projectCloud, tags: ["Docker", "CI/CD"] },
];
