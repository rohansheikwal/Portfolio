import React from 'react';
import { motion } from 'framer-motion'; // motion used for motion components
import { MapPin, Monitor, BookOpen, Activity, Mouse, Terminal } from 'lucide-react';

const About = () => {
    return (
        <section id="about" style={{ padding: '6rem 0 var(--section-spacing)' }}>
            <div className="container" style={{ maxWidth: '1000px' }}>

                <style>{`
                    /* Core Bento Architecture */
                    .bento-grid {
                        display: grid;
                        grid-template-columns: repeat(3, 1fr);
                        grid-auto-rows: 300px; /* Increased base height to safely contain all text */
                        gap: 1.5rem;
                        width: 100%;
                    }

                    .bento-card {
                        background: var(--bg-surface);
                        border: 1px solid rgba(255,255,255,0.05);
                        border-radius: 1.5rem; /* Strict Apple-style curves */
                        padding: 2.5rem;
                        position: relative;
                        overflow: hidden;
                        display: flex;
                        flex-direction: column;
                        transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
                    }

                    .bento-card:hover {
                        transform: translateY(-5px);
                        border-color: rgba(255,255,255,0.1);
                        box-shadow: 0 15px 30px rgba(0,0,0,0.3);
                    }

                    /* Structural Asymmetry Spans */
                    .bento-tall { grid-column: span 1; grid-row: span 2; }
                    .bento-wide { grid-column: span 2; grid-row: span 1; }

                    /* Mobile Responsive Collapse */
                    @media (max-width: 1024px) { /* Trigger collapse on tablets and small laptops to avoid squashed text */
                        .bento-grid {
                            grid-template-columns: 1fr; /* Complete 1-column collapse */
                            grid-auto-rows: auto;
                        }
                        .bento-tall { grid-column: span 1; grid-row: auto; min-height: 400px; }
                        .bento-wide { grid-column: span 1; grid-row: auto; min-height: 280px; }
                        .bento-card { min-height: 280px; }
                    }

                    /* Map Radar Beacon Animation */
                    .radar-ping {
                        position: absolute;
                        top: 50%; left: 50%;
                        transform: translate(-50%, -50%);
                        width: 100%; height: 100%;
                        border-radius: 50%;
                        background: var(--accent-secondary);
                        z-index: -1;
                        animation: radarPulse 2s cubic-bezier(0, 0, 0.2, 1) infinite;
                    }
                    @keyframes radarPulse {
                        0% { transform: translate(-50%, -50%) scale(0.8); opacity: 0.8; }
                        100% { transform: translate(-50%, -50%) scale(3); opacity: 0; }
                    }

                    /* Infinite Scrolling Marquee */
                    .marquee-container {
                        display: flex;
                        width: 200%; /* Enough width to loop cleanly */
                        gap: 2rem;
                        animation: marqueeLoop 10s linear infinite;
                    }
                    @keyframes marqueeLoop {
                        0% { transform: translateX(0); }
                        100% { transform: translateX(-50%); } /* Shift exactly half to loop perfectly */
                    }
                    
                    /* Terminal Typewriter Blinker */
                    .blinking-cursor {
                        animation: terminalBlink 1s step-end infinite;
                    }
                    @keyframes terminalBlink {
                        0%, 100% { opacity: 1; }
                        50% { opacity: 0; }
                    }

                    /* Elegant internal scrollbar for overflowing content */
                    .journey-text-scroll::-webkit-scrollbar {
                        width: 4px;
                    }
                    .journey-text-scroll::-webkit-scrollbar-track {
                        background: rgba(255,255,255,0.02);
                        border-radius: 4px;
                        margin-top: 10px;
                        margin-bottom: 10px;
                    }
                    .journey-text-scroll::-webkit-scrollbar-thumb {
                        background: rgba(100, 255, 218, 0.3);
                        border-radius: 4px;
                    }
                    .journey-text-scroll::-webkit-scrollbar-thumb:hover {
                        background: var(--accent-primary);
                    }
                `}</style>

                {/* Header */}
                <motion.h2
                    className="section-title"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                >
                    <span>About Me</span>
                </motion.h2>

                {/* The Interlocking Bento Block */}
                <div className="bento-grid">
                    
                    {/* Block 1 (Tall Left): The Journey Narrative */}
                    <motion.div 
                        className="bento-card bento-tall"
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                    >
                        <h3 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '1.5rem', color: 'var(--text-primary)' }}>My Journey</h3>
                        <div className="journey-text-scroll" style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem', color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.7, zIndex: 2, flex: 1, overflowY: 'auto', paddingRight: '0.5rem' }}>
                            <p>
                                Hello! I'm <span style={{ color: 'var(--accent-primary)', fontWeight: 600 }}>Rohan Yadav</span>, a dedicated Full Stack Developer pursuing my B.Tech in Computer Science at Lovely Professional University.
                            </p>
                            <p>
                                My journey is defined by engineering impactful systems—from Architecting <strong style={{color: '#fff'}}>Real-Time MERN</strong> platforms to deploying secure <strong style={{color: '#fff'}}>NoSQL structures</strong> that scale effortlessly. 
                            </p>
                            <p>
                                I approach software primarily with a strict problem-first mindset. Whether building enterprise inventory engines or collaborating on innovative full-stack hubs, my absolute priority is shipping <strong style={{color: '#fff'}}>clean, performant logic</strong> and unbreakable database configurations.
                            </p>
                        </div>
                        {/* Decorative background flair */}
                        <div style={{ position: 'absolute', bottom: '-10%', right: '-10%', opacity: 0.05, transform: 'rotate(-15deg)', pointerEvents: 'none' }}>
                            <Terminal size={200} />
                        </div>
                    </motion.div>

                    {/* Block 2 (Wide Top Right): Target Location Radar Map */}
                    <motion.div 
                        className="bento-card bento-wide"
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ delay: 0.1 }}
                        style={{ padding: 0, justifyContent: 'center', alignItems: 'center' }}
                    >
                        {/* CSS Wireframe Map Texture Layer */}
                        <div style={{ 
                            position: 'absolute', inset: 0, opacity: 0.05, pointerEvents: 'none',
                            backgroundImage: 'radial-gradient(var(--text-primary) 1.5px, transparent 1.5px)', backgroundSize: '20px 20px'
                        }} />
                        
                        <div style={{ display: 'flex', alignItems: 'center', gap: '2.5rem', zIndex: 2 }}>
                            <div style={{ position: 'relative' }}>
                                <div style={{ background: 'var(--bg-panel)', padding: '1rem', borderRadius: '50%', boxShadow: '0 0 20px rgba(0,0,0,0.5)', zIndex: 2, position: 'relative' }}>
                                    <MapPin size={36} color="var(--accent-secondary)" />
                                </div>
                                <div className="radar-ping" />
                            </div>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
                                <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 600 }}>Current Base</span>
                                <h3 style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--text-primary)', margin: 0, letterSpacing: '-0.02em' }}>Haryana, India</h3>
                                <span style={{ color: '#22c55e', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '0.4rem', marginTop: '0.2rem' }}>
                                    <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#22c55e' }} />
                                    Available for Remote
                                </span>
                            </div>
                        </div>
                    </motion.div>

                    {/* Block 3 (Normal Bottom Middle): CLI Terminal Sandbox */}
                    <motion.div 
                        className="bento-card"
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ delay: 0.2 }}
                        style={{ background: '#080c17', padding: '1.8rem', border: '1px solid rgba(100, 255, 218, 0.1)' }}
                    >
                        {/* Terminal Header */}
                        <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem', paddingBottom: '1rem', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                            <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#ef4444' }} />
                            <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#f59e0b' }} />
                            <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#22c55e' }} />
                        </div>
                        {/* Active Terminal Typewriter String */}
                        <div style={{ fontFamily: '"Fira Code", monospace', fontSize: '0.9rem', color: '#a855f7', lineHeight: 1.8 }}>
                            <span style={{ color: '#3b82f6' }}>const</span> profile = {'{'}
                            <br/>
                            <span style={{ marginLeft: '1rem', color: 'var(--text-primary)' }}>experience:</span> <span style={{ color: '#22c55e' }}>"2+ Yrs"</span>,
                            <br/>
                            <span style={{ marginLeft: '1rem', color: 'var(--text-primary)' }}>coreStack:</span> <span style={{ color: '#22c55e' }}>"MERN"</span>,
                            <br/>
                            <span style={{ marginLeft: '1rem', color: 'var(--text-primary)' }}>streak:</span> <span style={{ color: '#22c55e' }}>70</span>
                            <br/>
                            {'}'}<span className="blinking-cursor" style={{ color: '#fff' }}>_</span>
                        </div>
                    </motion.div>

                    {/* Block 4 (Normal Bottom Right): Infinite Marquee Hobbies */}
                    <motion.div 
                        className="bento-card"
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ delay: 0.3 }}
                        style={{ padding: '2rem 0', justifyContent: 'center' }}
                    >
                        <h3 style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-muted)', marginBottom: '1.5rem', textAlign: 'center', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                            When Not Coding
                        </h3>
                        
                        <div style={{ overflow: 'hidden', padding: '1rem 0' }}>
                            <div className="marquee-container">
                                {/* First Set */}
                                <div style={{ display: 'flex', gap: '3rem', paddingLeft: '3rem' }}>
                                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.8rem' }}>
                                        <BookOpen size={28} color="var(--accent-primary)" /> <span style={{ fontSize: '0.85rem', color: 'var(--text-primary)', fontWeight: 500 }}>Books</span>
                                    </div>
                                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.8rem' }}>
                                        <Monitor size={28} color="var(--accent-secondary)" /> <span style={{ fontSize: '0.85rem', color: 'var(--text-primary)', fontWeight: 500 }}>Movies</span>
                                    </div>
                                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.8rem' }}>
                                        <Activity size={28} color="#22c55e" /> <span style={{ fontSize: '0.85rem', color: 'var(--text-primary)', fontWeight: 500 }}>Football</span>
                                    </div>
                                </div>
                                {/* Identical Duplicate Set for Seamless Math Looping */}
                                <div style={{ display: 'flex', gap: '3rem' }}>
                                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.8rem' }}>
                                        <BookOpen size={28} color="var(--accent-primary)" /> <span style={{ fontSize: '0.85rem', color: 'var(--text-primary)', fontWeight: 500 }}>Books</span>
                                    </div>
                                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.8rem' }}>
                                        <Monitor size={28} color="var(--accent-secondary)" /> <span style={{ fontSize: '0.85rem', color: 'var(--text-primary)', fontWeight: 500 }}>Movies</span>
                                    </div>
                                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.8rem' }}>
                                        <Activity size={28} color="#22c55e" /> <span style={{ fontSize: '0.85rem', color: 'var(--text-primary)', fontWeight: 500 }}>Football</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                </div>

                {/* Vertical Scroll Direction Indicator */}
                <motion.div 
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.8, duration: 1 }}
                    style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginTop: '5rem', color: 'var(--text-muted)' }}
                >
                    <span style={{ fontSize: '0.75rem', marginBottom: '0.8rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Discover</span>
                    <motion.div
                        animate={{ y: [0, 8, 0] }}
                        transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                    >
                        <Mouse size={24} color="var(--text-secondary)" />
                    </motion.div>
                </motion.div>

            </div>
        </section>
    );
};

export default About;
