import { ExternalLink, Github } from 'lucide-react';

const Projects = () => {
    const projects = [
        {
            title: "Financial Dashboard",
            description: "An interactive personal finance hub for monitoring transactions and visualizing net worth. Built with a focus on speed and clarity, transforming raw financial data into actionable insights through a sleek, modern interface.",
            tech: ["React", "Vite", "JavaScript"],
            links: {
                demo: "https://financial-dashboard-two-livid.vercel.app/",
                github: "https://github.com/jmidoriy1/Financial-Dashboard"
            },
            image: "linear-gradient(to right bottom, #1e293b, #0f172a)"
        },
        {
            title: "Library Management System",
            description: "An all-in-one digital library hub that simplifies resource management for staff and patrons alike. Users can browse the digital catalog and check availability in real-time",
            tech: ["HTML", "CSS", "SQL", "PHP"],
            links: {
                github: "https://github.com/jmidoriy1/LIBRARY-MANAGEMENT-SYSTEM"
            },
            image: "linear-gradient(to right bottom, #111827, #1f2937)"
        },
        {
            title: "Floppy Bird",
            description: "A modern take on a viral classic. This project explores the intersection of rapid prototyping and AI-assisted development, leveraging AI Studio to refine game mechanics and TypeScript logic for a polished user experience.",
            tech: ["Typescript", "HTML", "AIStudio"],
            links: {
                demo: "https://floppybird-delta-silk.vercel.app/",
                github: "https://github.com/jmidoriy1/Flappybird"
            },
            image: "linear-gradient(to right bottom, #111827, #1f2937)"
        }
    ];

    return (
        <section id="projects" className="section">
            <div className="container">
                <div className="section-header">
                    <h2 className="section-title">Projects</h2>
                    <p className="section-subtitle">A selection of projects I’ve worked on</p>
                </div>

                <div className="projects-grid">
                    {projects.map((project, index) => (
                        <div key={index} className="glass-card project-card">
                            {/* Project Preview Placeholder */}
                            <div className="project-preview">
                                <span style={{ color: 'var(--text-dim)', fontWeight: 500 }}>Project Preview</span>
                            </div>

                            <div className="project-content">
                                <h3 className="project-title">{project.title}</h3>
                                <p className="project-description">{project.description}</p>

                                <div className="tech-stack">
                                    {project.tech.map((t) => (
                                        <span key={t} className="tech-mini-tag">
                                            {t}
                                        </span>
                                    ))}
                                </div>

                                <div className="project-links">
                                    {project.links.demo && (
                                        <a
                                            href={project.links.demo}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="icon-link"
                                        >
                                            <ExternalLink size={18} /> Live Demo
                                        </a>
                                    )}
                                    {project.links.github && (
                                        <a
                                            href={project.links.github}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="icon-link"
                                        >
                                            <Github size={18} /> Code
                                        </a>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
