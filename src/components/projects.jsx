import React from 'react';
import ProjectCard from './projectCards.jsx';
const Projects = () => {
  const projects = [
    {
      title: "ASSUREM – Web Recruitment Platform",
      year: "2023",
      description: "Developed a web platform designed to simplify the recruitment process and assist young job seekers in their employment search. Multidisciplinary project for 2nd year.",
      tags: ["Web Development", "Recruitment", "Full Stack", "Multidisciplinary"],
      type: "Multidisciplinary Project – 2nd Year",
      images: [
        "/images/assurem/a.png",
        "/images/assurem/b.png",
        "/images/assurem/c.png",
        "/images/assurem/d.png",
         "/images/assurem/e.png",
        "/images/assurem/f.png",
        "/images/assurem/g.png"
      ],
      //githubUrl: "https://github.com/yourusername/assurem-platform",
      //demoUrl: "https://assurem-demo.com"
    },
    {
      title: "Inventory Management Application (ESI SBA)",
      year: "2024",
      description: "Designed and implemented a stock management software for the ESI educational store handling items, transactions, statistics, and history.",
      tags: ["Stock Management", "Software Development", "Database", "Backend"],
      type: "Multidisciplinary Project – 3rd Year",
       images: [
        "/images/magasin-esi/A.png",
        "/images/magasin-esi/B.png",
        "/images/magasin-esi/C",
        "/images/magasin-esi/D",
        "/images/magasin-esi/F",
        "/images/magasin-esi/G"
      ],
      githubUrl: "https://github.com/narin2120/Magasin-ESI"
    },
    {
      title: "CodeGrad – Final Year Project Management Platform",
      year: "2025",
      description: "Building a comprehensive platform for managing multidisciplinary and final-year projects (PFE) with advanced project tracking features.",
      tags: ["Project Management", "PFE", "Full Stack", "React", "Node.js"],
      type: "Multidisciplinary Project – 4th Year",
      images:  [
        "/images/codegrad/a.jpg",
        "/images/codegrad/b.jpg",
        "/images/codegrad/c.jpg",
        "/images/codegrad/d.jpg",
         "/images/codegrad/e.jpg",
         "/images/codegrad/g.jpg",
         "/images/codegrad/h.jpg",
        "/images/codegrad/k.jpg",
       
      ],
      githubUrl: "https://github.com/narin2120/project_2SC_PFE"
    },
    {
      title: "Inventory Management Application (Sonelgaz)",
      year: "2024",
      description: "Development of the Front-End interface for Sonelgaz's stock management software during a 15-day internship.",
      tags: ["Frontend", "Internship", "UI/UX", "React", "Sonelgaz"],
      type: "Internship – 15 days",
      images:  [
        "/images/stock-sonalgez/a.png",
        "/images/stock-sonalgez/b.png",
        "/images/stock-sonalgez/c.png",
        "/images/stock-sonalgez/d.png",
         "/images/stock-sonalgez/e.png",
        "/images/stock-sonalgez/f.png",
        "/images/stock-sonalgez/g.png",
           "/images/stock-sonalgez/h.png",
        "/images/stock-sonalgez/i.png",
        "/images/stock-sonalgez/j.png",
         "/images/stock-sonalgez/k.png",
        "/images/stock-sonalgez/l.png",
           "/images/stock-sonalgez/m.png",
        "/images/stock-sonalgez/n.png",

      ],
     // githubUrl: "https://github.com/yourusername/sonelgaz-inventory"
    }
  ];

  return (
    <section id="projects" className="py-20 bg-black">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-white text-center mb-4">Professional Experience</h2>
        <div className="border-t border-gray-700 w-24 mx-auto mb-16"></div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={index} {...project} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;