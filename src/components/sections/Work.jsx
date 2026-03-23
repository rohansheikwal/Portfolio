import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'; // motion used for motion components
import { Briefcase, ExternalLink, Github, Folder, ArrowRight, Star } from 'lucide-react';

const featuredProjects = [
    {
        title: "Inventory Management Website",
        description: "A centralized platform to track stock levels, manage item records, reduce errors, and improve inventory efficiency for machine spare parts.",
        tools: ["JavaScript", "Node.js", "Express", "React"],
        github: "https://github.com/rohansheikwal/Inventory-Management-Website1",
        live: "#",
        image: "/inventory_flat.png"
    },
    {
        title: "Innovate-Hub",
        description: "A full-stack collaborative platform designed to connect individuals with similar innovative ideas, fostering team formation and idea sharing.",
        tools: ["HTML", "Tailwind CSS", "PHP", "MySQL"],
        github: "https://github.com/rohansheikwal/Innovate-Hub",
        live: "#",
        image: "/innovate_flat.png"
    },
    {
        title: "AI CHATBOT",
        description: "An intelligent Language Translator AI Chatbot designed to provide real-time, accurate language translation using advanced NLP and external APIs.",
        tools: ["PHP", "NLP/API", "Local Host"],
        github: "https://github.com/rohansheikwal/AI_CHATBOT",
        live: "#",
        image: "/chatbot_flat.png"
    },
    {
        title: "Student Management",
        description: "A RESTful backend application built using Node.js and Express.js that performs full CRUD operations on student records.",
        tools: ["JavaScript", "Node.js", "Express"],
        github: "https://github.com/rohansheikwal/Student-Management",
        live: "#",
        image: "/student_flat.png"
    }
];

const otherRepos = [
    { name: "SDLC-Assignment1", lang: "Document", stars: 1, updated: "Updated last week" },
    { name: "BoardSphere", lang: "JavaScript", stars: 1, updated: "Updated 3 weeks ago" },
    { name: "InnerEcho", lang: "JavaScript", stars: 1, updated: "Updated last month" },
    { name: "Issue-Tracker", lang: "JavaScript", stars: 1, updated: "Updated on Feb 9" }
];

const TiltCardWrapper = ({ children, delay }) => {
    const ref = useRef(null);
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const mouseXSpring = useSpring(x, { stiffness: 300, damping: 30, mass: 0.5 });
    const mouseYSpring = useSpring(y, { stiffness: 300, damping: 30, mass: 0.5 });

    const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
    const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

    const handleMouseMove = (e) => {
        if (!ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        const width = rect.width;
        const height = rect.height;
        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;
        const xPct = (mouseX / width) - 0.5;
        const yPct = (mouseY / height) - 0.5;
        x.set(xPct);
        y.set(yPct);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay, duration: 0.5 }}
            style={{ perspective: 1000, height: '100%' }}
        >
            <motion.div
                ref={ref}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                style={{
                    rotateX,
                    rotateY,
                    transformStyle: "preserve-3d",
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    background: 'var(--bg-surface)',
                    borderRadius: '0.75rem',
                    overflow: 'hidden',
                    border: '1px solid rgba(255,255,255,0.05)',
                    boxShadow: '0 8px 24px -10px rgba(2,12,27,1)'
                }}
                className="featured-card"
            >
                {/* Physical 3D projection base frame */}
                <div style={{ transform: "translateZ(30px)", transformStyle: "preserve-3d", height: '100%', display: 'flex', flexDirection: 'column' }}>
                    {children}
                </div>
            </motion.div>
        </motion.div>
    );
};

const Work = () => {
    return (
        <section id="projects" style={{ padding: 'var(--section-spacing) 0' }}>
            <div className="container" style={{ maxWidth: '1200px' }}>
                <style>{`
                    .projects-layout {
                        display: grid;
                        grid-template-columns: 280px 1fr;
                        gap: 2.5rem;
                    }
                    /* Ensure strictly 2 columns for the projects */
                    .projects-grid {
                        display: grid;
                        grid-template-columns: repeat(2, 1fr);
                        gap: 1.5rem;
                        width: 100%;
                    }
                    
                    @media (max-width: 1024px) {
                        .projects-layout {
                            grid-template-columns: 1fr;
                        }
                    }
                    @media (max-width: 600px) {
                        .projects-grid {
                            grid-template-columns: 1fr;
                        }
                    }
                    .repo-list::-webkit-scrollbar {
                        width: 6px;
                    }
                    .repo-list::-webkit-scrollbar-thumb {
                        background: rgba(100, 255, 218, 0.3);
                        border-radius: 4px;
                    }
                    .featured-card:hover .img-overlay {
                        opacity: 0 !important;
                    }
                    .featured-card:hover .featured-img {
                        transform: scale(1.05);
                    }
                    /* Attractive Font for Titles */
                    .project-title {
                        font-size: 1.4rem;
                        font-weight: 800;
                        background: linear-gradient(135deg, #ffffff 0%, var(--accent-primary) 100%);
                        -webkit-background-clip: text;
                        -webkit-text-fill-color: transparent;
                        margin-bottom: 0;
                        letter-spacing: -0.02em;
                        text-shadow: 0 0 20px rgba(100, 255, 218, 0.1);
                    }
                    
                    /* --- UNIQUE EFFECTS --- */
                    
                    .featured-card {
                        transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275) !important;
                    }
                    .featured-card:hover {
                        transform: translateY(-8px) scale(1.01);
                        box-shadow: 0 20px 40px -5px rgba(2,12,27,0.8), 0 0 25px rgba(100,255,218,0.15) !important;
                        border-color: rgba(100,255,218,0.4) !important;
                    }
                    
                    /* Shimmer effect over image */
                    .img-wrapper-fx {
                        position: relative;
                        overflow: hidden;
                    }
                    .img-wrapper-fx::after {
                        content: '';
                        position: absolute;
                        top: 0;
                        left: -150%;
                        width: 50%;
                        height: 100%;
                        background: linear-gradient(to right, rgba(255,255,255,0) 0%, rgba(255,255,255,0.3) 50%, rgba(255,255,255,0) 100%);
                        transform: skewX(-25deg);
                        transition: all 0.7s ease;
                        z-index: 5;
                        pointer-events: none;
                    }
                    .featured-card:hover .img-wrapper-fx::after {
                        left: 200%;
                    }

                    /* Sidebar Repo Effects */
                    .repo-item-fx {
                        position: relative;
                        overflow: hidden;
                        z-index: 1;
                        padding: 1rem; 
                        background: var(--bg-panel); 
                        border-radius: 0.5rem; 
                        border: 1px solid rgba(100,255,218,0.15);
                        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
                        box-shadow: 0 4px 10px rgba(0,0,0,0.1);
                    }
                    .repo-item-fx::before {
                        content: '';
                        position: absolute;
                        left: 0;
                        top: 0;
                        height: 100%;
                        width: 4px;
                        background: var(--accent-primary);
                        transform: scaleY(0);
                        transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
                        transform-origin: bottom;
                    }
                    .repo-item-fx:hover {
                        transform: translateX(6px);
                        border-color: rgba(100,255,218,0.4);
                        background: rgba(100,255,218,0.08);
                    }
                    .repo-item-fx:hover::before {
                        transform: scaleY(1);
                        transform-origin: top;
                        box-shadow: 0 0 15px var(--accent-primary);
                    }

                    .repo-other-fx {
                        position: relative;
                        padding: 1rem; 
                        background: rgba(255,255,255,0.02); 
                        border-radius: 0.5rem; 
                        border: 1px solid rgba(255,255,255,0.05);
                        transition: all 0.3s ease;
                    }
                    .repo-other-fx:hover {
                        background: rgba(255,255,255,0.05);
                        border-color: rgba(255,255,255,0.2);
                        transform: translateY(-3px);
                        box-shadow: 0 8px 20px rgba(0,0,0,0.3);
                    }
                    
                    /* Tool pill float animation */
                    .tool-pill {
                        background: rgba(100,255,218,0.05);
                        padding: 0.25rem 0.75rem;
                        border-radius: 1rem;
                        border: 1px solid rgba(100,255,218,0.1);
                        transition: all 0.3s ease;
                        position: relative;
                        top: 0;
                    }
                    .featured-card:hover .tool-pill {
                        background: rgba(100,255,218,0.15);
                        border-color: rgba(100,255,218,0.3);
                        top: -3px;
                        box-shadow: 0 4px 10px rgba(100,255,218,0.1);
                    }
                `}</style>

                <motion.h2
                    className="section-title"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                >
                    <Briefcase size={32} color="var(--accent-primary)" />
                    Featured Projects
                </motion.h2>

                <div className="projects-layout">
                    {/* Left Sidebar: GitHub Repositories */}
                    <div className="repo-sidebar" style={{ position: 'sticky', top: '100px', height: 'fit-content' }}>
                        <h3 style={{ fontSize: '1.2rem', color: 'var(--text-primary)', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <Github size={20} color="var(--accent-secondary)" /> All Repositories
                        </h3>

                        <div className="repo-list" style={{
                            maxHeight: '60vh',
                            overflowY: 'auto',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '0.8rem',
                            paddingRight: '1rem'
                        }}>
                            {/* Featured in Repo List */}
                            {featuredProjects.map(repo => (
                                <a key={repo.title} href={repo.github} style={{ textDecoration: 'none' }}>
                                    <div className="repo-item-fx">
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--accent-primary)', fontWeight: 600, marginBottom: '0.5rem', fontSize: '0.9rem' }}>
                                            <Folder size={16} /> {repo.title}
                                        </div>
                                        <div style={{ display: 'flex', gap: '1rem', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                                            <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}><div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#f1e05a' }}></div> {repo.tools[0]}</span>
                                            <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}><Star size={12} /> 1</span>
                                        </div>
                                    </div>
                                </a>
                            ))}

                            {/* Other Repos List */}
                            {otherRepos.map(repo => (
                                <a key={repo.name} href="#" style={{ textDecoration: 'none' }}>
                                    <div className="repo-other-fx">
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-primary)', fontWeight: 600, marginBottom: '0.5rem', fontSize: '0.9rem' }}>
                                            <Folder size={16} color="var(--text-secondary)" /> {repo.name}
                                        </div>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                                            <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                                                <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: repo.lang === 'JavaScript' ? '#f1e05a' : (repo.lang === 'HTML' ? '#e34c26' : '#89e051') }}></div>
                                                {repo.lang}
                                            </span>
                                            <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}><Star size={12} /> {repo.stars}</span>
                                        </div>
                                        <div style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.3)', marginTop: '0.5rem' }}>
                                            {repo.updated}
                                        </div>
                                    </div>
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Main Content: 2x2 Grid + Button */}
                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                        <div className="projects-grid">
                            {featuredProjects.map((project, i) => (
                                <TiltCardWrapper key={i} delay={i * 0.1}>
                                    {/* Image Section (Smaller Height) */}
                                    <div className="img-wrapper-fx" style={{ width: '100%', height: '170px', position: 'relative' }}>
                                        <div style={{ position: 'absolute', inset: 0, background: 'var(--accent-primary)', opacity: '0.15', zIndex: 1, mixBlendMode: 'multiply', transition: 'all 0.4s' }} className="img-overlay" />
                                        <img
                                            src={project.image}
                                            alt={project.title}
                                            style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s' }}
                                            className="featured-img"
                                        />
                                        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '60px', background: 'linear-gradient(to top, var(--bg-surface), transparent)', zIndex: 2 }} />
                                    </div>

                                    {/* Content Section */}
                                    <div style={{ padding: '0 1.5rem 1.5rem 1.5rem', display: 'flex', flexDirection: 'column', flexGrow: 1, position: 'relative', zIndex: 3, marginTop: '-10px', transformStyle: 'preserve-3d' }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem', transform: "translateZ(30px)" }}>
                                            {/* Stylized Attractive Font Title */}
                                            <h3 className="project-title">{project.title}</h3>
                                            <div style={{ display: 'flex', gap: '0.5rem', marginLeft: '0.5rem', transform: "translateZ(20px)" }}>
                                                <a href={project.github} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text-primary)', transition: 'color 0.2s' }} onMouseEnter={e => e.currentTarget.style.color = 'var(--accent-primary)'} onMouseLeave={e => e.currentTarget.style.color = 'var(--text-primary)'}>
                                                    <Github size={18} />
                                                </a>
                                                <a href={project.live} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text-primary)', transition: 'color 0.2s' }} onMouseEnter={e => e.currentTarget.style.color = 'var(--accent-primary)'} onMouseLeave={e => e.currentTarget.style.color = 'var(--text-primary)'}>
                                                    <ExternalLink size={18} />
                                                </a>
                                            </div>
                                        </div>

                                        <p style={{ color: 'var(--text-secondary)', lineHeight: 1.5, marginBottom: '1.25rem', flexGrow: 1, fontSize: '0.85rem', transform: "translateZ(10px)" }}>
                                            {project.description}
                                        </p>

                                        <ul style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', listStyle: 'none', color: 'var(--accent-primary)', fontSize: '0.75rem', fontFamily: 'monospace', fontWeight: 600, transform: "translateZ(40px)" }}>
                                            {project.tools.map(tool => (
                                                <li key={tool} className="tool-pill">{tool}</li>
                                            ))}
                                        </ul>
                                    </div>
                                </TiltCardWrapper>
                            ))}
                        </div>

                        {/* View All Repositories Button */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            style={{ marginTop: '2.5rem', display: 'flex', justifyContent: 'center' }}
                        >
                            <a
                                href="https://github.com/rohansheikwal"
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '0.75rem',
                                    padding: '0.8rem 2rem',
                                    background: 'rgba(100,255,218,0.1)',
                                    border: '1px solid var(--accent-primary)',
                                    color: 'var(--accent-primary)',
                                    borderRadius: '0.5rem',
                                    fontWeight: 600,
                                    fontSize: '0.9rem',
                                    textDecoration: 'none',
                                    transition: 'all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
                                }}
                                onMouseEnter={e => {
                                    e.currentTarget.style.background = 'var(--accent-primary)';
                                    e.currentTarget.style.color = '#0a192f';
                                    e.currentTarget.style.transform = 'translateY(-3px)';
                                }}
                                onMouseLeave={e => {
                                    e.currentTarget.style.background = 'rgba(100,255,218,0.1)';
                                    e.currentTarget.style.color = 'var(--accent-primary)';
                                    e.currentTarget.style.transform = 'translateY(0)';
                                }}
                            >
                                View All Repositories <ArrowRight size={18} />
                            </a>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Work;
