import { useState } from "react";
import { Canvas } from "./components/Canvas";
import { TopNav } from "./components/TopNav";
import { ExperienceView } from "./components/ExperienceView";
import { ProjectsView } from "./components/ProjectsView";
import { PhotosView } from "./components/PhotosView";
import { ContactView } from "./components/ContactView";
import { BlockData } from "./components/FloatingBlock";

export default function App() {
  const [currentView, setCurrentView] = useState<
    "canvas" | "experience" | "projects" | "photos" | "contact"
  >("canvas");

  // Generate floating blocks data
  const blocks: BlockData[] = [
    // Center - Name
    {
      id: "name",
      type: "name",
      title: "KOUROSH ARFANIA",
      subtitle: "DEVELOPER & DESIGNER",
      x: 2000,
      y: 2000,
      connections: ["exp1", "proj1", "proj2", "skill1", "contact1"],
    },

    // Experience blocks
    {
      id: "exp1",
      type: "experience",
      title: "NEW-GRAD SWE",
      subtitle: "Microsoft",
      content:
        "Building Microsoft's core billing infrastructure. Ensuring 99.999% accuracy for 100,000,000s events a day.",
      x: 1600,
      y: 1800,
      year: "2025-present",
      tags: ["C#", "Azure", "Apache Spark"],
      connections: ["exp2", "proj1"],
    },
    {
      id: "exp2",
      type: "experience",
      title: "FRONTEND DEVELOPER",
      subtitle: "Creative Agency",
      content:
        "Built interactive websites and web applications for clients. Specialized in animation and UI/UX.",
      x: 1400,
      y: 2100,
      year: "2020-2022",
      tags: ["JavaScript", "CSS", "Design"],
      connections: ["exp3"],
    },
    {
      id: "exp3",
      type: "experience",
      title: "JUNIOR DEVELOPER",
      subtitle: "Startup Studio",
      content:
        "Started career building MVPs and prototypes. Learned modern web development practices.",
      x: 1200,
      y: 1900,
      year: "2019-2020",
      tags: ["HTML", "CSS", "JavaScript"],
      connections: ["exp1"],
    },
    {
      id: "exp4",
      type: "experience",
      title: "FREELANCE DESIGNER",
      subtitle: "Self-employed",
      content: "Created brand identities and web designs for small businesses and startups.",
      x: 1700,
      y: 2400,
      year: "2018-2019",
      tags: ["Design", "Figma", "Branding"],
      connections: ["exp2"],
    },

    // Project blocks
    {
      id: "proj1",
      type: "project",
      title: "E-COMMERCE.APP",
      subtitle: "Full-stack shopping platform",
      content:
        "Built complete e-commerce solution with cart, checkout, and payment integration. Over 10k active users.",
      x: 2300,
      y: 1700,
      year: "2024",
      tags: ["React", "Node.js", "PostgreSQL"],
      connections: ["proj2", "skill1"],
    },
    {
      id: "proj2",
      type: "project",
      title: "ANALYTICS.DASH",
      subtitle: "Real-time data platform",
      content:
        "Created dashboard for visualizing business metrics with live updates and custom charts.",
      x: 2500,
      y: 2000,
      year: "2023",
      tags: ["React", "D3.js", "WebSocket"],
      connections: ["proj3"],
    },
    {
      id: "proj3",
      type: "project",
      title: "PORTFOLIO.GEN",
      subtitle: "Dynamic portfolio builder",
      content: "Tool for creating custom portfolios with drag-and-drop interface and templates.",
      x: 2400,
      y: 2300,
      year: "2023",
      tags: ["Next.js", "CMS", "TypeScript"],
      connections: ["proj4"],
    },
    {
      id: "proj4",
      type: "project",
      title: "MOBILE.SYNC",
      subtitle: "Cross-platform app",
      content: "Mobile application with cloud sync for personal task management.",
      x: 2700,
      y: 2200,
      year: "2022",
      tags: ["React Native", "Firebase"],
      connections: ["proj1"],
    },
    {
      id: "proj5",
      type: "project",
      title: "GAME.BAS",
      subtitle: "Browser puzzle game",
      content: "Retro-style puzzle game with high scores and achievements.",
      x: 2600,
      y: 1800,
      year: "2022",
      tags: ["Canvas", "JavaScript"],
      connections: ["proj2"],
    },

    // Skill blocks
    {
      id: "skill1",
      type: "skill",
      title: "REACT.JS",
      subtitle: "Expert Level",
      x: 2200,
      y: 2200,
      tags: ["Frontend"],
      connections: ["skill2"],
    },
    {
      id: "skill2",
      type: "skill",
      title: "TYPESCRIPT",
      subtitle: "Advanced",
      x: 1900,
      y: 2300,
      tags: ["Language"],
      connections: ["skill3"],
    },
    {
      id: "skill3",
      type: "skill",
      title: "NODE.JS",
      subtitle: "Intermediate",
      x: 2100,
      y: 1700,
      tags: ["Backend"],
      connections: ["skill4"],
    },
    {
      id: "skill4",
      type: "skill",
      title: "UI/UX DESIGN",
      subtitle: "Advanced",
      x: 1800,
      y: 2100,
      tags: ["Design"],
      connections: ["skill1"],
    },

    // Photo blocks
    {
      id: "photo1",
      type: "photo",
      title: "WORKSPACE.JPG",
      subtitle: "My setup",
      content: "Where the magic happens - minimal desk, dual monitors, mechanical keyboard.",
      x: 2800,
      y: 1900,
    },
    {
      id: "photo2",
      type: "photo",
      title: "TEAM.JPG",
      subtitle: "Conference 2023",
      content: "At the annual tech conference with the team.",
      x: 2900,
      y: 2100,
    },
    {
      id: "photo3",
      type: "photo",
      title: "PROJECT.JPG",
      subtitle: "Launch day",
      content: "Celebrating successful product launch.",
      x: 2850,
      y: 2400,
    },
    {
      id: "photo4",
      type: "photo",
      title: "TRAVEL.JPG",
      subtitle: "Remote work",
      content: "Working from different cities around the world.",
      x: 1300,
      y: 2300,
    },

    // Contact blocks
    {
      id: "contact1",
      type: "contact",
      title: "EMAIL",
      subtitle: "hello@example.com",
      x: 2000,
      y: 1600,
      connections: ["contact2"],
    },
    {
      id: "contact2",
      type: "contact",
      title: "GITHUB",
      subtitle: "github.com/you",
      x: 1700,
      y: 1600,
      connections: ["contact3"],
    },
    {
      id: "contact3",
      type: "contact",
      title: "TWITTER",
      subtitle: "@yourhandle",
      x: 2300,
      y: 1500,
      connections: ["contact4"],
    },
    {
      id: "contact4",
      type: "contact",
      title: "LINKEDIN",
      subtitle: "linkedin.com/in/you",
      x: 2100,
      y: 1400,
      connections: ["contact1"],
    },
  ];

  const experiences = blocks.filter((b) => b.type === "experience");
  const projects = blocks.filter((b) => b.type === "project");
  const photos = blocks.filter((b) => b.type === "photo");
  const contacts = blocks.filter((b) => b.type === "contact");

  const handleBlockClick = (block: BlockData) => {
    console.log("Block clicked:", block);
    // You can add custom interactions here
  };

  return (
    <div className="size-full bg-background text-foreground">
      <TopNav currentView={currentView} onNavigate={setCurrentView} />

      {currentView === "canvas" && (
        <Canvas blocks={blocks} onBlockClick={handleBlockClick} />
      )}
      {currentView === "experience" && <ExperienceView experiences={experiences} />}
      {currentView === "projects" && <ProjectsView projects={projects} />}
      {currentView === "photos" && <PhotosView photos={photos} />}
      {currentView === "contact" && <ContactView contacts={contacts} />}
    </div>
  );
}
