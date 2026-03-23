import React from 'react';
import { motion } from 'framer-motion';
import SkillGlobe from '../SkillGlobe';

const Skills = () => {

    return (
        <section id="skills" style={{ padding: 'var(--section-spacing) 0', overflow: 'hidden' }}>
            <div className="container" style={{ maxWidth: '1200px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    style={{ textAlign: 'center', marginBottom: '1rem' }}
                >
                    <h2 className="section-title" style={{ marginBottom: '1.5rem' }}>
                        <span>Core <span className="text-gradient">Expertise</span></span>
                    </h2>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', maxWidth: '600px', margin: '0 auto' }}>
                        The specialized tools and technologies I use to forge robust, scalable, and elegant digital solutions.
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1 }}
                    style={{ 
                        display: 'flex', 
                        justifyContent: 'center', 
                        alignItems: 'center', 
                        width: '100%', 
                        minHeight: '600px',
                        position: 'relative'
                    }}
                >
                    <SkillGlobe />
                </motion.div>
            </div>
        </section>
    );
};

export default Skills;
