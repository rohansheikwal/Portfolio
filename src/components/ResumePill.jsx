import React from 'react';
import { motion } from 'framer-motion'; // motion used for motion.a

const ResumePill = () => {
    return (
        <motion.a
            href="#"
            className="resume-pill hover-target"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.2, type: "spring", stiffness: 100 }}
        >
            RESUME
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M7 17l9.2-9.2M17 17V7H7" />
            </svg>
        </motion.a>
    );
};

export default ResumePill;
