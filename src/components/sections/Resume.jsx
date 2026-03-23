import React, { useState } from 'react';
import { motion } from 'framer-motion'; // motion used for motion components
import { BookOpen, FileText, Download, Eye } from 'lucide-react';
import MagneticButton from '../MagneticButton';

const history = [
    { role: "Bachelor of Technology, Computer Science", entity: "Lovely Professional University | Phagwara, Punjab", date: "Aug 2023 - Present", text: "Currently pursuing B.Tech in CSE. Focusing on core Computer Science principles, Advanced Data Structures, and scalable Software Engineering practices." },
    { role: "Intermediate (12th Grade) - 79%", entity: "Md. Senior Sec School | Mankrola, Haryana", date: "Jun 2022 - Mar 2023", text: "Completed Higher Secondary Education in the Science stream, achieving a solid academic foundation." },
    { role: "Matriculation (10th Grade) - 86%", entity: "Army Public School | Ambala, Haryana", date: "Mar 2020 - May 2021", text: "Completed Secondary Education with a strong discipline and outstanding academic record." }
];

const Resume = () => {
    const [showPreview, setShowPreview] = useState(false);

    return (
        <section id="resume" style={{ padding: 'var(--section-spacing) 0' }}>
            <div className="container" style={{ maxWidth: '900px' }}>

                <motion.h2
                    className="section-title"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    style={{ marginBottom: '2rem' }}
                >
                    <BookOpen size={32} color="var(--accent-primary)" />
                    Resume
                </motion.h2>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    style={{ 
                        marginBottom: '4rem', 
                        display: 'flex', 
                        flexDirection: 'column', 
                        background: 'var(--bg-panel)', 
                        padding: '2rem', 
                        borderRadius: '1rem', 
                        border: '1px solid rgba(255,255,255,0.05)'
                    }}
                >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginBottom: '1.5rem' }}>
                        <div style={{ 
                            padding: '1rem', 
                            background: 'rgba(100, 255, 218, 0.1)', 
                            borderRadius: '0.75rem',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                        }}>
                             <FileText size={32} color="var(--accent-primary)" />
                        </div>
                        <div>
                            <h3 style={{ fontSize: '1.5rem', color: 'var(--text-primary)', marginBottom: '0.25rem' }}>Rohan Yadav</h3>
                            <p style={{ color: 'var(--text-muted)' }}>Full-Stack Developer Resume.pdf</p>
                        </div>
                    </div>
                    <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                        <MagneticButton>
                            <a 
                                onClick={(e) => {
                                    e.preventDefault();
                                    setShowPreview(!showPreview);
                                }}
                                style={{ 
                                    display: 'flex', 
                                    alignItems: 'center', 
                                    gap: '0.5rem', 
                                    textDecoration: 'none',
                                    padding: '0.75rem 1.5rem',
                                    borderRadius: '0.5rem',
                                    border: '1px solid var(--accent-primary)',
                                    color: 'var(--accent-primary)',
                                    fontWeight: 500,
                                    transition: 'all 0.2s',
                                    cursor: 'pointer'
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.background = 'rgba(100, 255, 218, 0.1)';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.background = 'transparent';
                                }}
                            >
                                <Eye size={20} />
                                Preview
                            </a>
                        </MagneticButton>
                        <MagneticButton>
                            <a 
                                href="/resume.pdf" 
                                download="Rohan_Yadav_Resume.pdf"
                                style={{ 
                                    display: 'flex', 
                                    alignItems: 'center', 
                                    gap: '0.5rem', 
                                    textDecoration: 'none',
                                    padding: '0.75rem 1.5rem',
                                    borderRadius: '0.5rem',
                                    background: 'var(--accent-primary)',
                                    color: '#0a192f',
                                    fontWeight: 600,
                                    transition: 'all 0.2s',
                                    cursor: 'pointer'
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.opacity = '0.9';
                                    e.currentTarget.style.transform = 'translateY(-2px)';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.opacity = '1';
                                    e.currentTarget.style.transform = 'translateY(0)';
                                }}
                            >
                                <Download size={20} />
                                Download
                            </a>
                        </MagneticButton>
                    </div>

                    {showPreview && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            style={{ 
                                marginTop: '2rem', 
                                width: '100%', 
                                borderRadius: '0.75rem', 
                                overflow: 'hidden', 
                                border: '1px solid rgba(255,255,255,0.1)',
                                backgroundColor: 'var(--bg-color)'
                            }}
                        >
                            <iframe 
                                src="/resume.pdf#view=FitH" 
                                title="Resume Preview"
                                style={{ width: '100%', height: '800px', border: 'none', display: 'block' }} 
                            />
                        </motion.div>
                    )}
                </motion.div>

                <motion.h3
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    style={{ fontSize: '1.8rem', color: 'var(--text-primary)', marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}
                >
                    Experience & Education
                </motion.h3>

                <div style={{ position: 'relative', paddingLeft: '2rem' }}>
                    {/* Vertical Line */}
                    <div style={{ position: 'absolute', top: 0, bottom: 0, left: 0, width: '2px', background: 'var(--bg-panel)' }} />

                    {history.map((item, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ delay: i * 0.15 }}
                            style={{ position: 'relative', paddingBottom: '3rem' }}
                        >
                            {/* Dot indicator */}
                            <div style={{ position: 'absolute', left: '-2.35rem', top: '0.2rem', width: '14px', height: '14px', borderRadius: '50%', background: 'var(--accent-primary)', border: '3px solid var(--bg-color)' }} />

                            <h3 style={{ fontSize: '1.4rem', color: 'var(--text-primary)', marginBottom: '0.2rem' }}>{item.role}</h3>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1rem' }}>
                                <span style={{ color: 'var(--accent-secondary)', fontWeight: 500, fontSize: '1.1rem' }}>{item.entity}</span>
                                <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{item.date}</span>
                            </div>
                            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}>{item.text}</p>
                        </motion.div>
                    ))}
                </div>

            </div>
        </section>
    );
};

export default Resume;
