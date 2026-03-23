import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, Linkedin, Github, MessageSquare, Send, Quote, CheckCircle } from 'lucide-react';
import MagneticButton from '../MagneticButton';

const Contact = () => {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState(null); // 'success' or 'error'

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setSubmitStatus(null);
        
        const formData = new FormData(e.target);
        
        formData.append("access_key", "a4d3e7c1-a25f-4a34-b64a-2ce0505b22c3");

        const object = Object.fromEntries(formData);
        const json = JSON.stringify(object);

        try {
            const res = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Accept: "application/json"
                },
                body: json
            }).then((res) => res.json());

            if (res.success) {
                setSubmitStatus('success');
                e.target.reset();
            } else {
                setSubmitStatus('error');
            }
        } catch {
            // Error caught but no specific handling needed
            setSubmitStatus('error');
        } finally {
            setIsSubmitting(false);
            // Hide success message after 5 seconds
            setTimeout(() => setSubmitStatus(null), 5000);
        }
    };
    return (
        <section id="contact" style={{
            padding: 'calc(var(--section-spacing) * 0.5) 0 3rem',
            background: 'rgba(2, 12, 27, 0.3)',
            borderTop: '1px solid rgba(100, 255, 218, 0.05)',
            marginTop: '0'
        }}>
            <div className="container" style={{ maxWidth: '1100px' }}>
                <style>{`
                    .contact-grid {
                        display: grid;
                        grid-template-columns: 1fr 1.5fr;
                        gap: 2.5rem;
                        margin-bottom: 4rem;
                    }
                    @media (max-width: 850px) {
                        .contact-grid {
                            grid-template-columns: 1fr;
                        }
                    }
                    .contact-card {
                        background: var(--bg-surface);
                        border-radius: 1rem;
                        padding: 2.5rem;
                        border: 1px solid rgba(100, 255, 218, 0.05);
                        box-shadow: 0 10px 30px -15px rgba(2,12,27,0.7);
                    }
                    .contact-info-item {
                        display: flex;
                        align-items: center;
                        gap: 1.25rem;
                        margin-bottom: 1.5rem;
                    }
                    .contact-icon-wrapper {
                        width: 50px;
                        height: 50px;
                        border-radius: 50%;
                        background: rgba(100, 255, 218, 0.1);
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        color: var(--accent-primary);
                        border: 1px solid rgba(100,255,218,0.2);
                        flex-shrink: 0;
                    }
                    .contact-info-text {
                        color: var(--text-secondary);
                        font-size: 1.05rem;
                        text-decoration: none;
                        transition: color 0.2s;
                    }
                    .contact-info-text:hover {
                        color: var(--accent-primary);
                    }
                    .info-label {
                        color: var(--text-muted);
                        font-size: 0.8rem;
                        text-transform: uppercase;
                        letter-spacing: 0.05em;
                        margin-bottom: 0.2rem;
                    }
                    .form-group {
                        margin-bottom: 1.5rem;
                    }
                    .form-label {
                        display: block;
                        color: var(--text-primary);
                        margin-bottom: 0.5rem;
                        font-size: 0.95rem;
                        font-weight: 500;
                    }
                    .form-input, .form-textarea {
                        width: 100%;
                        background: rgba(10, 25, 47, 0.7);
                        border: 1px solid rgba(255, 255, 255, 0.1);
                        border-radius: 0.5rem;
                        padding: 1rem;
                        color: var(--text-primary);
                        font-family: inherit;
                        transition: all 0.3s ease;
                    }
                    .form-input:focus, .form-textarea:focus {
                        outline: none;
                        border-color: var(--accent-primary);
                        box-shadow: 0 0 10px rgba(100, 255, 218, 0.1);
                    }
                    .form-textarea {
                        min-height: 150px;
                        resize: vertical;
                    }
                    .submit-btn {
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        gap: 0.75rem;
                        width: 100%;
                        padding: 1rem;
                        background: rgba(100, 255, 218, 0.1);
                        border: 1px solid var(--accent-primary);
                        color: var(--accent-primary);
                        border-radius: 0.5rem;
                        font-weight: 600;
                        font-size: 1.05rem;
                        cursor: pointer;
                        transition: all 0.3s;
                    }
                    .submit-btn:hover {
                        background: var(--accent-primary);
                        color: #0a192f;
                        transform: translateY(-2px);
                    }
                `}</style>

                <div style={{ position: 'relative', textAlign: 'center', marginBottom: '5rem' }}>
                    {/* Big Ambient Background Word */}
                    <div style={{
                        position: 'absolute',
                        top: '50%',
                        left: '50%',
                        transform: 'translate(-50%, -50%)',
                        fontSize: 'clamp(5rem, 15vw, 10rem)',
                        fontWeight: 900,
                        color: 'transparent',
                        WebkitTextStroke: '2px rgba(100, 255, 218, 0.05)',
                        whiteSpace: 'nowrap',
                        zIndex: 0,
                        pointerEvents: 'none',
                        letterSpacing: '0.2em',
                        userSelect: 'none'
                    }}>
                        CONTACT
                    </div>
                    {/* Glowing Accent Orb */}
                    <div style={{
                        position: 'absolute',
                        top: '50%',
                        left: '50%',
                        transform: 'translate(-50%, -50%)',
                        width: '300px',
                        height: '300px',
                        background: 'radial-gradient(circle, rgba(100, 255, 218, 0.08) 0%, transparent 70%)',
                        zIndex: 0,
                        pointerEvents: 'none',
                        filter: 'blur(20px)'
                    }} />

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        style={{ position: 'relative', zIndex: 1 }}
                    >
                        <div style={{ color: 'var(--accent-primary)', fontWeight: 600, letterSpacing: '0.1em', marginBottom: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                            <MessageSquare size={18} /> WHAT'S NEXT?
                        </div>
                        <h2 className="section-title" style={{ marginBottom: '1.5rem' }}>
                            <span>Get In Touch</span>
                        </h2>
                    </motion.div>
                </div>

                <div className="contact-grid">
                    {/* Left Column: Info & Quote */}
                    <motion.div 
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}
                    >
                        {/* Box 1: Info */}
                        <div className="contact-card">
                            <h3 style={{ fontSize: '1.4rem', color: 'var(--text-primary)', marginBottom: '2rem', fontWeight: 700 }}>Contact Information</h3>
                            
                            <div className="contact-info-item">
                                <div className="contact-icon-wrapper"><Mail size={22} /></div>
                                <div>
                                    <div className="info-label">Email Me At</div>
                                    <a href="mailto:rohansheikwal@gmail.com" className="contact-info-text">rohansheikwal@gmail.com</a>
                                </div>
                            </div>
                            
                            <div className="contact-info-item">
                                <div className="contact-icon-wrapper"><Phone size={22} /></div>
                                <div>
                                    <div className="info-label">Call Me At</div>
                                    <a href="tel:9518669299" className="contact-info-text">+91 9518669299</a>
                                </div>
                            </div>
                            
                            <div className="contact-info-item">
                                <div className="contact-icon-wrapper"><Linkedin size={22} /></div>
                                <div>
                                    <div className="info-label">Connect on LinkedIn</div>
                                    <a href="https://www.linkedin.com/in/rohan-sheikwal/" target="_blank" rel="noopener noreferrer" className="contact-info-text">rohan-sheikwal</a>
                                </div>
                            </div>

                            <div className="contact-info-item" style={{ marginBottom: 0 }}>
                                <div className="contact-icon-wrapper"><Github size={22} /></div>
                                <div>
                                    <div className="info-label">Check my code</div>
                                    <a href="https://github.com/rohansheikwal" target="_blank" rel="noopener noreferrer" className="contact-info-text">rohansheikwal</a>
                                </div>
                            </div>
                        </div>

                        {/* Box 2: Quote */}
                        <div className="contact-card" style={{ position: 'relative', background: 'linear-gradient(135deg, rgba(17,34,64,0.9), rgba(10,25,47,0.9))' }}>
                            <Quote size={40} color="var(--accent-primary)" style={{ position: 'absolute', top: '1.5rem', right: '1.5rem', opacity: 0.1 }} />
                            <p style={{ 
                                fontSize: '1.1rem', 
                                color: 'var(--text-primary)', 
                                fontStyle: 'italic', 
                                lineHeight: 1.6,
                                position: 'relative',
                                zIndex: 1,
                                marginBottom: '1rem'
                            }}>
                                "Good design is adding complexity to make things simple. Good engineering is removing complexity to make things robust."
                            </p>
                            <div style={{ color: 'var(--accent-primary)', fontWeight: 600, fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <div style={{ width: '20px', height: '2px', background: 'var(--accent-primary)' }}/> Rohan Yadav
                            </div>
                        </div>
                    </motion.div>

                    {/* Right Column: Contact Form */}
                    <motion.div 
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <div className="contact-card" style={{ height: '100%' }}>
                            <h3 style={{ fontSize: '1.6rem', color: 'var(--text-primary)', marginBottom: '1rem', fontWeight: 700 }}>Send Me A Message</h3>
                            <p style={{ color: 'var(--text-secondary)', marginBottom: '2.5rem', fontSize: '0.95rem' }}>
                                Have a project in mind or just want to say hi? Feel free to message me!
                            </p>
                            
                            <form onSubmit={handleSubmit}>
                                <div className="form-group">
                                    <label className="form-label">Your Name</label>
                                    <input type="text" name="name" className="form-input" placeholder="John Doe" required />
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Email Address</label>
                                    <input type="email" name="email" className="form-input" placeholder="john@example.com" required />
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Your Message</label>
                                    <textarea name="message" className="form-textarea" placeholder="Hello Rohan, I'd like to talk about..." required></textarea>
                                </div>
                                
                                {submitStatus === 'error' && (
                                    <div style={{ color: '#ef4444', marginBottom: '1rem', fontSize: '0.9rem' }}>
                                        Something went wrong. Please email me directly instead.
                                    </div>
                                )}
                                
                                <MagneticButton>
                                    <button 
                                        className="submit-btn" 
                                        type="submit" 
                                        disabled={isSubmitting || submitStatus === 'success'}
                                        style={{ 
                                            opacity: (isSubmitting || submitStatus === 'success') ? 0.7 : 1,
                                            cursor: (isSubmitting || submitStatus === 'success') ? 'not-allowed' : 'pointer',
                                            background: submitStatus === 'success' ? 'rgba(16, 185, 129, 0.1)' : '',
                                            borderColor: submitStatus === 'success' ? '#10b981' : '',
                                            color: submitStatus === 'success' ? '#10b981' : ''
                                        }}
                                    >
                                        {isSubmitting ? (
                                            'Sending...'
                                        ) : submitStatus === 'success' ? (
                                            <><CheckCircle size={18} /> Message Sent!</>
                                        ) : (
                                            <><Send size={18} /> Send Message</>
                                        )}
                                    </button>
                                </MagneticButton>
                            </form>
                        </div>
                    </motion.div>
                </div>

                {/* Footer Copyright */}
                <div style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '1rem',
                    color: 'var(--text-muted)',
                    fontSize: '0.9rem',
                    borderTop: '1px solid rgba(255,255,255,0.05)',
                    paddingTop: '3rem'
                }}>
                    <div style={{ fontFamily: 'monospace' }}>Designed & Built by Rohan Yadav</div>
                    <div style={{ color: 'rgba(255,255,255,0.2)' }}>© {new Date().getFullYear()} All Rights Reserved</div>
                </div>

            </div>
        </section>
    );
};

export default Contact;
