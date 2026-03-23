import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion'; // motion used for motion components
import { Link } from 'react-router-dom';
import MagneticButton from '../MagneticButton';

const Hero = () => {
    const skills = ['Java', 'Python', 'React', 'JavaScript', 'Node.js', 'MongoDB', 'CSS'];
    
    // Simple blinking cursor effect
    const [blink, setBlink] = useState(true);
    useEffect(() => {
        const interval = setInterval(() => setBlink(b => !b), 500);
        return () => clearInterval(interval);
    }, []);

    return (
        <section className="hero" id="home" style={{
            minHeight: '80vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
            paddingTop: '6rem',
            paddingBottom: '2rem'
        }}>
            <div className="container" style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>

                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    style={{ position: 'relative', width: '150px', height: '150px', marginBottom: '2rem' }}
                >
                    <div style={{
                        position: 'absolute', inset: -4, borderRadius: '50%',
                        background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))',
                        opacity: 0.5, filter: 'blur(8px)', zIndex: 0
                    }} />
                    <img 
                        src="/profile.png" 
                        alt="Rohan Yadav" 
                        style={{
                            width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover',
                            position: 'relative', zIndex: 1, border: '2px solid rgba(255,255,255,0.1)'
                        }} 
                        onError={(e) => {
                            e.target.onerror = null; 
                            e.target.src = 'https://via.placeholder.com/150?text=Profile';
                        }}
                    />
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                    style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem', maxWidth: '750px' }}
                >
                    <h1 style={{ fontSize: 'clamp(3rem, 6vw, 4.5rem)', fontWeight: 800, lineHeight: 1.1, letterSpacing: '-0.02em', margin: 0 }}>
                        <span className="text-gradient">Rohan Yadav</span>
                    </h1>
                    
                    <h2 style={{ fontSize: 'clamp(1.5rem, 3vw, 2rem)', fontWeight: 400, color: 'var(--text-secondary)', margin: '0 0 1rem 0' }}>
                        Full Stack Developer <span style={{ color: 'var(--accent-secondary)', opacity: blink ? 1 : 0 }}>|</span>
                    </h2>

                    <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', maxWidth: '600px', margin: '0 auto', lineHeight: 1.6 }}>
                        I engineer scalable web applications and seamless user experiences. From conceptualizing robust backend architectures to crafting pixel-perfect interfaces, I transform complex ideas into real-world impact.
                    </p>

                    {/* Skill Pills */}
                    <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0.75rem', marginTop: '1.5rem', marginBottom: '2rem' }}>
                        {skills.map((skill, index) => (
                            <motion.span 
                                key={skill}
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 0.4 + (index * 0.1) }}
                                style={{
                                    background: 'rgba(59, 130, 246, 0.15)',
                                    color: 'var(--text-primary)',
                                    padding: '0.4rem 1rem',
                                    borderRadius: '2rem',
                                    fontSize: '0.85rem',
                                    fontWeight: 600,
                                    border: '1px solid rgba(59, 130, 246, 0.3)'
                                }}
                            >
                                {skill}
                            </motion.span>
                        ))}
                    </div>

                    <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
                        <MagneticButton>
                            <Link to="/projects" style={{
                                background: 'var(--accent-primary)', color: '#ffffff',
                                padding: '0.8rem 2rem', borderRadius: '0.375rem', fontWeight: 600,
                                fontSize: '1rem', transition: 'all 0.2s', boxShadow: '0 4px 14px 0 rgba(59, 130, 246, 0.39)',
                                display: 'inline-block'
                            }}>
                                View My Work
                            </Link>
                        </MagneticButton>
                        <MagneticButton>
                            <Link to="/contact" style={{
                                background: 'transparent', color: 'var(--text-primary)', border: '1px solid rgba(255,255,255,0.2)',
                                padding: '0.8rem 2rem', borderRadius: '0.375rem', fontWeight: 600,
                                fontSize: '1rem', transition: 'all 0.2s',
                                display: 'inline-block'
                            }}
                            onMouseOver={(e) => { e.target.style.background = 'rgba(255,255,255,0.05)'; }}
                            onMouseOut={(e) => { e.target.style.background = 'transparent'; }}
                            >
                                Contact Me
                            </Link>
                        </MagneticButton>
                    </div>
                </motion.div>

            </div>
        </section>
    );
};

export default Hero;
