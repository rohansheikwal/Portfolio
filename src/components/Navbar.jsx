import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Menu, X } from 'lucide-react'; // motion used for motion.header and motion.div

const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Skills', path: '/skills' },
    { name: 'Projects', path: '/projects' },
    { name: 'Certifications', path: '/certifications' },
    { name: 'Achievements', path: '/achievements' },
    { name: 'Resume', path: '/resume' },
    { name: 'Contact', path: '/contact' }
];

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 10);
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Close mobile menu when navigating
    useEffect(() => {
        setMobileOpen(false);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [location]);

    return (
        <motion.header
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            className="navbar"
            style={{
                position: 'sticky', // Sticky is better for precise MPA layouts
                top: 0,
                zIndex: 50,
                background: scrolled ? 'rgba(11, 17, 33, 0.95)' : 'rgba(11, 17, 33, 1)',
                borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
                transition: 'all 0.3s ease',
                padding: '0 1rem'
            }}
        >
            <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: '80px', maxWidth: '1000px', margin: '0 auto', width: '100%' }}>
                <Link to="/" style={{ fontSize: '1.5rem', fontWeight: 800, letterSpacing: '0.05em', fontFamily: 'monospace' }}>
                    <span className="text-gradient">&lt;RY /&gt;</span>
                </Link>

                {/* Desktop Nav */}
                <nav style={{ display: 'none', gap: '2rem' }} className="desktop-nav">
                    <style>{`@media (min-width: 1024px) { .desktop-nav { display: flex !important; } }`}</style>
                    {navLinks.map((link) => {
                        const isActive = location.pathname === link.path;
                        return (
                            <Link
                                key={link.name}
                                to={link.path}
                                style={{
                                    fontSize: '0.9rem',
                                    fontWeight: isActive ? 600 : 500,
                                    color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
                                    borderBottom: isActive ? '2px solid var(--accent-primary)' : '2px solid transparent',
                                    paddingBottom: '0.2rem',
                                    transition: 'all 0.2s'
                                }}
                                onMouseOver={(e) => {
                                    if (!isActive) e.target.style.color = 'var(--text-primary)';
                                }}
                                onMouseOut={(e) => {
                                    if (!isActive) e.target.style.color = 'var(--text-secondary)';
                                }}
                            >
                                {link.name}
                            </Link>
                        )
                    })}
                </nav>

                {/* Mobile Toggle */}
                <button
                    className="mobile-toggle"
                    onClick={() => setMobileOpen(!mobileOpen)}
                    style={{ display: 'block', color: 'var(--text-primary)' }}
                >
                    <style>{`@media (min-width: 1024px) { .mobile-toggle { display: none !important; } }`}</style>
                    {mobileOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile Menu */}
            {mobileOpen && (
                <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: '100vh' }}
                    style={{
                        position: 'absolute', top: '80px', left: 0, width: '100%',
                        background: 'var(--bg-color)', display: 'flex', flexDirection: 'column',
                        alignItems: 'center', paddingTop: '2rem', gap: '2rem'
                    }}
                >
                    {navLinks.map((link) => {
                        const isActive = location.pathname === link.path;
                        return (
                            <Link
                                key={link.name}
                                to={link.path}
                                style={{
                                    fontSize: '1.5rem',
                                    fontWeight: isActive ? 700 : 500,
                                    color: isActive ? 'var(--accent-primary)' : 'inherit'
                                }}
                            >
                                {link.name}
                            </Link>
                        )
                    })}
                </motion.div>
            )}
        </motion.header>
    );
};

export default Navbar;
