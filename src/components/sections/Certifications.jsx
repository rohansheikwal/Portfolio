import React from 'react';
import { motion } from 'framer-motion'; // motion used for motion components
import { Award } from 'lucide-react';
import confetti from 'canvas-confetti';

const certs = [
    {
        title: "Angular",
        issuer: "Infosys Springboard",
        date: "March 2026",
        description: "Course completion certificate representing a thorough understanding of Angular development and best practices.",
        link: "#",
        image: "/angular_cert.png", // Please save screenshot as public/angular_cert.png
        tag: "Infosys"
    },
    {
        title: "Introduction To Internet Of Things",
        issuer: "NPTEL / IIT Kharagpur",
        date: "Jan-Apr 2025",
        description: "Successfully completed the 12-week Elite online certification course funded by the MoE, Govt. of India.",
        link: "#",
        image: "/iot_nptel_cert.png", // Please save screenshot as public/iot_nptel_cert.png
        tag: "NPTEL"
    },
    {
        title: "Dark Code Derby",
        issuer: "Capgemini / LPU",
        date: "April 2024",
        description: "Participated in the competitive coding competition organized by Capgemini Students Club “Techgem Sphere”.",
        link: "#",
        image: "/dark_code_cert.png", // Please save screenshot as public/dark_code_cert.png
        tag: "Capgemini"
    }
];

const Certifications = () => {
    return (
        <section id="certifications" style={{ padding: 'var(--section-spacing) 0' }}>
            <div className="container" style={{ maxWidth: '1100px' }}>
                <style>{`
                    .cert-grid {
                        display: grid;
                        grid-template-columns: repeat(3, 1fr);
                        gap: 2rem;
                        margin-top: 3rem;
                    }
                    @media (max-width: 900px) {
                        .cert-grid {
                            grid-template-columns: repeat(2, 1fr);
                        }
                    }
                    @media (max-width: 600px) {
                        .cert-grid {
                            grid-template-columns: 1fr;
                        }
                    }
                    .cert-card-container {
                        perspective: 1200px;
                        height: 380px;
                        display: flex;
                        flex-direction: column;
                        gap: 1.25rem;
                        cursor: pointer;
                    }
                    
                    .cert-card-inner {
                        position: relative;
                        width: 100%;
                        height: 100%;
                        transition: transform 0.8s cubic-bezier(0.2, 0.8, 0.2, 1);
                        transform-style: preserve-3d;
                        border-radius: 1rem;
                    }
                    
                    .cert-card-container:hover .cert-card-inner {
                        transform: rotateY(180deg);
                        box-shadow: 0 20px 40px rgba(0, 0, 0, 0.6), 0 0 20px rgba(100, 255, 218, 0.15);
                    }
                    
                    .cert-card-front, .cert-card-back {
                        position: absolute;
                        width: 100%;
                        height: 100%;
                        backface-visibility: hidden;
                        border-radius: 1rem;
                        overflow: hidden;
                        box-shadow: 0 10px 30px rgba(0,0,0,0.3);
                        border: 1px solid rgba(255, 255, 255, 0.1);
                    }
                    
                    /* FRONT FACE DESIGN */
                    .cert-card-front {
                        background: #0f172a;
                        display: flex;
                        flex-direction: column;
                    }
                    
                    .cert-image {
                        width: 100%;
                        height: 100%;
                        object-fit: cover;
                        object-position: center top;
                        transition: transform 0.6s ease;
                    }
                    .cert-card-container:hover .cert-image {
                        transform: scale(1.08);
                    }
                    
                    /* Premium Glass Pill */
                    .cert-tag {
                        position: absolute;
                        top: 1.25rem;
                        left: 1.25rem;
                        background: rgba(99, 102, 241, 0.85); /* Indigo accent */
                        backdrop-filter: blur(8px);
                        color: white;
                        padding: 0.4rem 1.2rem;
                        border-radius: 2rem;
                        font-size: 0.75rem;
                        font-weight: 700;
                        letter-spacing: 0.5px;
                        text-transform: uppercase;
                        z-index: 2;
                        border: 1px solid rgba(255, 255, 255, 0.2);
                        box-shadow: 0 4px 15px rgba(0,0,0,0.4);
                    }
                    
                    /* Gradient Overlay for Text Readability */
                    .cert-image-overlay {
                        position: absolute;
                        bottom: 0;
                        left: 0;
                        right: 0;
                        height: 50%;
                        background: linear-gradient(to top, rgba(10, 25, 47, 0.95) 10%, rgba(10, 25, 47, 0.6) 50%, transparent 100%);
                        z-index: 1;
                    }
                    
                    .cert-front-title {
                        position: absolute;
                        bottom: 1.5rem;
                        left: 1.5rem;
                        right: 1.5rem;
                        color: white;
                        font-size: 1.15rem;
                        font-weight: 700;
                        z-index: 2;
                        margin: 0;
                        text-shadow: 0 4px 10px rgba(0,0,0,0.8);
                        line-height: 1.4;
                    }
                    
                    /* INNER SHIMMER ON FRONT */
                    .cert-card-front::after {
                        content: '';
                        position: absolute;
                        top: 0;
                        left: -150%;
                        width: 100%;
                        height: 100%;
                        background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.1), transparent);
                        transform: skewX(-20deg);
                        transition: 0.6s;
                        z-index: 3;
                        pointer-events: none;
                    }
                    .cert-card-container:hover .cert-card-front::after {
                        left: 150%;
                    }

                    /* BACK FACE DESIGN */
                    .cert-card-back {
                        transform: rotateY(180deg);
                        background: linear-gradient(135deg, rgba(15, 23, 42, 0.95) 0%, rgba(30, 41, 59, 0.98) 100%);
                        display: flex;
                        flex-direction: column;
                        padding: 1.5rem;
                        justify-content: space-between;
                        border: 1px solid rgba(100, 255, 218, 0.2);
                    }
                    
                    /* Glowing orb behind text */
                    .cert-card-back::before {
                        content: '';
                        position: absolute;
                        top: -50%;
                        left: -50%;
                        width: 200%;
                        height: 200%;
                        background: radial-gradient(circle at center, rgba(100, 255, 218, 0.05) 0%, transparent 60%);
                        z-index: 0;
                        pointer-events: none;
                    }

                    .cert-title {
                        position: relative;
                        z-index: 1;
                        background: linear-gradient(90deg, #60a5fa, #a78bfa);
                        -webkit-background-clip: text;
                        -webkit-text-fill-color: transparent;
                        font-size: 1.15rem;
                        font-weight: 800;
                        margin-bottom: 0.75rem;
                        line-height: 1.3;
                    }
                    
                    .cert-description {
                        position: relative;
                        z-index: 1;
                        color: rgba(255,255,255,0.85); /* Brighter for readability */
                        font-size: 0.95rem;
                        line-height: 1.5;
                        flex-grow: 1;
                        overflow-y: auto;
                    }
                    
                    .cert-footer {
                        position: relative;
                        z-index: 1;
                        display: flex;
                        justify-content: space-between;
                        align-items: center;
                        margin-top: 1rem;
                        padding-top: 1rem;
                        border-top: 1px solid rgba(255, 255, 255, 0.1);
                        font-weight: 500;
                    }
                    .cert-footer-issuer { color: var(--text-muted); }
                    .cert-footer-date { color: #60a5fa; }
                    
                    /* BEAUTIFUL BUTTON */
                    .cert-btn {
                        position: relative;
                        z-index: 1;
                        margin-top: 1.25rem;
                        text-align: center;
                        padding: 0.75rem;
                        background: rgba(100, 255, 218, 0.1);
                        color: var(--accent-primary);
                        border: 1px solid rgba(100, 255, 218, 0.3);
                        border-radius: 0.5rem;
                        text-decoration: none;
                        font-size: 0.95rem;
                        font-weight: 600;
                        letter-spacing: 0.4px;
                        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
                        overflow: hidden;
                    }
                    
                    .cert-btn::before {
                        content: '';
                        position: absolute;
                        top: 0;
                        left: 0;
                        width: 100%;
                        height: 100%;
                        background: var(--accent-primary);
                        transform: scaleX(0);
                        transform-origin: left;
                        transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
                        z-index: -1;
                    }
                    .cert-btn:hover {
                        color: #0a192f;
                        border-color: var(--accent-primary);
                        box-shadow: 0 0 15px rgba(100, 255, 218, 0.4);
                    }
                    .cert-btn:hover::before {
                        transform: scaleX(1);
                    }
                    
                    .hover-detail-text {
                        color: rgba(255, 255, 255, 0.4);
                        font-size: 0.75rem;
                        text-align: center;
                        font-weight: 600;
                        letter-spacing: 1px;
                        text-transform: uppercase;
                        transition: opacity 0.3s, transform 0.3s;
                    }
                    .cert-card-container:hover .hover-detail-text {
                        opacity: 0.2;
                        transform: translateY(10px);
                    }
                `}</style>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    style={{ textAlign: 'center' }}
                >
                    <h2 className="section-title" style={{ marginBottom: '1rem' }}>
                        <span><Award size={32} color="var(--accent-primary)" style={{ display: 'block', margin: '0 auto 0.5rem' }} />Certifications</span>
                    </h2>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', maxWidth: '800px', margin: '0 auto 3rem' }}>
                        Professional credentials that validate my technical expertise and continuous learning journey.
                    </p>
                </motion.div>

                <div className="cert-grid">
                    {certs.map((cert, i) => (
                        <motion.div
                            key={i}
                            className="cert-card-container"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ delay: i * 0.1 }}
                            onClick={() => confetti({
                                particleCount: 100,
                                spread: 70,
                                origin: { y: 0.6 }
                            })}
                        >
                            <div className="cert-card-inner">
                                {/* FRONT */}
                                <div className="cert-card-front">
                                    <div className="cert-tag">{cert.tag}</div>
                                    <div className="cert-image-overlay"></div>
                                    <h3 className="cert-front-title">{cert.title}</h3>
                                    <img src={cert.image} alt={cert.title} className="cert-image" />
                                </div>
                                
                                {/* BACK */}
                                <div className="cert-card-back">
                                    <h3 className="cert-title">{cert.title}</h3>
                                    <p className="cert-description">{cert.description}</p>
                                    
                                    <div className="cert-footer">
                                        <span className="cert-footer-issuer">{cert.issuer}</span>
                                        <span className="cert-footer-date">{cert.date}</span>
                                    </div>
                                    
                                    <a href={cert.link} target="_blank" rel="noopener noreferrer" className="cert-btn">
                                        View Credential
                                    </a>
                                </div>
                            </div>
                            <div className="hover-detail-text">Hover to flip & view details</div>
                        </motion.div>
                    ))}
                </div>

            </div>
        </section>
    );
};

export default Certifications;
