import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';

const MagneticButton = ({ children }) => {
    const ref = useRef(null);
    const [position, setPosition] = useState({ x: 0, y: 0 });

    const mouseMove = (e) => {
        const { clientX, clientY } = e;
        const { top, left, width, height } = ref.current.getBoundingClientRect();
        
        // Calculate the distance from exactly the center of the bounding box
        const x = clientX - (left + width / 2);
        const y = clientY - (top + height / 2);

        // Apply a smooth 15% physical displacement pull toward the mouse trajectory
        setPosition({ x: x * 0.15, y: y * 0.15 });
    };

    const mouseLeave = () => {
        // Snap back to exactly center once cursor escapes bounding box
        setPosition({ x: 0, y: 0 });
    };

    return (
        <motion.div
            ref={ref}
            onMouseMove={mouseMove}
            onMouseLeave={mouseLeave}
            animate={{ x: position.x, y: position.y }}
            transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }}
            style={{ display: 'inline-block' }}
            className="magnetic-wrapper"
        >
            {children}
        </motion.div>
    );
};

export default MagneticButton;
