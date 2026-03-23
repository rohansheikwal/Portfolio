import React from 'react';
import { motion } from 'framer-motion'; // motion used for motion components
import { Trophy, Server, Flame, Github, Medal } from 'lucide-react';

const milestones = [
    { title: "Backend Architecture - Real-Time MERN App", description: "Architected an Anonymous Confession Wall platform featuring secure JWT authentication systems and seamless real-time data handling using scalable NoSQL schemas.", year: "2026", icon: Server },
    { title: "70+ Day Coding Streak", description: "Maintained an unbroken daily coding streak for over 70 consecutive days, consistently shipping code, learning new frameworks, and solving complex algorithm challenges.", year: "2025", icon: Flame },
    { title: "Active Technical Portfolio (10+ Repositories)", description: "Maintaining a robust suite of public GitHub repositories. Consistently pushing diverse, real-world projects that demonstrate adherence to clean code principles and advanced version control workflows.", year: "2023 - Present", icon: Github },
    { title: "2nd Runner-Up (College Athletics)", description: "Secured 3rd place in highly competitive college track and field running events, demonstrating extreme discipline, endurance, and dedication alongside academics.", year: "2023", icon: Medal }
];

const Achievements = () => {
    return (
        <section id="achievements" style={{ padding: 'var(--section-spacing) 0' }}>
            <div className="container" style={{ maxWidth: '900px' }}>
                <style>{`
                    .achievement-card {
                        position: relative;
                        background: var(--bg-surface);
                        border-radius: 1rem;
                        padding: 1.5rem 2rem;
                        overflow: hidden;
                        z-index: 1;
                        transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
                        border: 1px solid rgba(255,255,255,0.05);
                        display: flex;
                        flex-direction: column;
                        gap: 1rem;
                    }
                    
                    /* Advanced Neon Glowing Border Tracer */
                    .achievement-card::before {
                        content: '';
                        position: absolute;
                        inset: 0;
                        border-radius: 1rem;
                        padding: 2px; /* Border thickness */
                        background: linear-gradient(135deg, var(--accent-primary) 0%, transparent 40%, transparent 60%, var(--accent-secondary) 100%);
                        -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
                        -webkit-mask-composite: xor;
                        mask-composite: exclude;
                        opacity: 0;
                        transition: opacity 0.4s ease;
                        z-index: -1;
                        pointer-events: none;
                    }
                    
                    .achievement-card:hover {
                        transform: translateX(12px) translateY(-5px);
                        box-shadow: -15px 15px 30px rgba(0, 0, 0, 0.4);
                        background: rgba(15, 23, 42, 0.8);
                    }
                    
                    .achievement-card:hover::before {
                        opacity: 1;
                        animation: borderGlowTrace 3s linear infinite;
                    }
                    
                    @keyframes borderGlowTrace {
                        0% { filter: hue-rotate(0deg); }
                        100% { filter: hue-rotate(360deg); }
                    }
                    
                    /* Icon Hover Animation */
                    .achievement-icon-wrapper {
                        transition: all 0.4s ease;
                        background: rgba(100, 255, 218, 0.05);
                        padding: 0.8rem;
                        border-radius: 0.75rem;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                    }
                    .achievement-card:hover .achievement-icon-wrapper {
                        transform: scale(1.1) rotate(-5deg);
                        background: rgba(100, 255, 218, 0.15);
                        box-shadow: 0 0 20px rgba(100, 255, 218, 0.2);
                    }
                    
                    /* Pill Shimmer Animation */
                    .achievement-year {
                        position: relative;
                        overflow: hidden;
                        padding: 0.4rem 1rem;
                        background: var(--bg-panel);
                        border-radius: 2rem;
                        font-size: 0.85rem;
                        font-weight: 600;
                        color: var(--text-secondary);
                        border: 1px solid rgba(255,255,255,0.05);
                        transition: all 0.3s ease;
                    }
                    .achievement-card:hover .achievement-year {
                        color: var(--text-primary);
                        border-color: rgba(255,255,255,0.2);
                    }
                    .achievement-year::after {
                        content: '';
                        position: absolute;
                        top: 0;
                        left: -150%;
                        width: 100%;
                        height: 100%;
                        background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
                        transform: skewX(-20deg);
                        transition: all 0.6s ease;
                    }
                    .achievement-card:hover .achievement-year::after {
                        left: 150%;
                    }
                `}</style>

                <motion.h2
                    className="section-title"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                >
                    <Trophy size={32} color="var(--accent-primary)" />
                    Key Achievements
                </motion.h2>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    {milestones.map((item, i) => (
                        <motion.div
                            key={i}
                            className="achievement-card"
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ delay: i * 0.1 }}
                        >
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
                                    <div className="achievement-icon-wrapper">
                                        <item.icon size={26} color="var(--accent-primary)" strokeWidth={1.5} />
                                    </div>
                                    <h3 style={{ fontSize: '1.25rem', color: 'var(--text-primary)', margin: 0, fontWeight: 700 }}>
                                        {item.title}
                                    </h3>
                                </div>
                                <span className="achievement-year">
                                    {item.year}
                                </span>
                            </div>
                            <p style={{ color: 'var(--text-secondary)', margin: 0, lineHeight: 1.6, paddingLeft: '4.5rem' }}>
                                {item.description}
                            </p>
                        </motion.div>
                    ))}
                </div>

            </div>
        </section>
    );
};

export default Achievements;
