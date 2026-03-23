import React from 'react';
import { motion } from 'framer-motion'; // motion used for motion.a

const StatusPill = () => {
    return (
        <motion.a
            href="mailto:hello@rohanyadav.local"
            className="status-pill"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5, type: "spring", stiffness: 100 }}
        >
            <div className="status-dot" />
            <span>AVAILABLE FOR HIRE</span>
        </motion.a>
    );
};

export default StatusPill;
