import React from 'react';
import { motion } from 'framer-motion'; // motion used for motion.div

const SocialSidebar = () => {
    return (
        <motion.div
            className="social-sidebar"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 1 }}
        >
            <a href="#" className="hover-target">GITHUB</a>
            <a href="#" className="hover-target">LINKEDIN</a>
            <a href="#" className="hover-target">TWITTER</a>
            <a href="#" className="hover-target">INSTAGRAM</a>
        </motion.div>
    );
};

export default SocialSidebar;
