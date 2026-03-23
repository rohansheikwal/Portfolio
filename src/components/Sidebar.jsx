import React from 'react';
import { Home, User, Code2, Briefcase, Mail } from 'lucide-react';

const Sidebar = () => {
    const handleNav = (e, id) => {
        e.preventDefault();
        if (window.lenis) {
            window.lenis.scrollTo(id, { offset: -100 });
        } else {
            document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <nav className="sidebar-nav">
            <a href="#home" onClick={(e) => handleNav(e, '#home')} className="sidebar-icon" title="Home">
                <Home size={22} strokeWidth={1.5} />
            </a>
            <a href="#about" onClick={(e) => handleNav(e, '#about')} className="sidebar-icon" title="About system">
                <User size={22} strokeWidth={1.5} />
            </a>
            <a href="#skills" onClick={(e) => handleNav(e, '#skills')} className="sidebar-icon" title="Tech Stack">
                <Code2 size={22} strokeWidth={1.5} />
            </a>
            <a href="#projects" onClick={(e) => handleNav(e, '#projects')} className="sidebar-icon" title="Workspace">
                <Briefcase size={22} strokeWidth={1.5} />
            </a>
            <a href="#contact" onClick={(e) => handleNav(e, '#contact')} className="sidebar-icon" title="Ping">
                <Mail size={22} strokeWidth={1.5} />
            </a>
        </nav>
    );
};

export default Sidebar;
