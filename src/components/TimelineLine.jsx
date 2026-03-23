import React, { useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const TimelineLine = () => {
    // Read exact viewport vertical scroll map
    const { scrollYProgress } = useScroll();
    
    // Use window height to render only horizontally aligned on larger screens
    const [isDesktop, setIsDesktop] = useState(true);
    
    useEffect(() => {
        const handleResize = () => setIsDesktop(window.innerWidth > 1024);
        window.addEventListener('resize', handleResize);
        handleResize();
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    // Translate global 0.0 -> 1.0 progress into direct percentage height rendering
    const mappedHeight = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

    if (!isDesktop) return null; // Hide on mobile strictly for space layout reasons

    return (
        <div style={{
            position: 'fixed',
            left: '3%', // Snuggly bound to the far left container edge
            top: 0,
            bottom: 0,
            width: '2px', // Razor thin track
            background: 'rgba(255, 255, 255, 0.03)', // Barely visible empty track channel
            zIndex: 990,
            pointerEvents: 'none',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center'
        }}>
            {/* Active Rendered Neon Stroke */}
            <motion.div 
                style={{
                    width: '100%',
                    height: mappedHeight, 
                    background: 'var(--accent-primary)',
                    boxShadow: '0 0 15px var(--accent-primary), 0 0 5px var(--accent-primary)' // Ambient glowing aura layer
                }}
            />
            
            {/* The Leading "Orb" acting as the tip of the vector line drawing it down */}
            <motion.div
                style={{
                    position: 'absolute',
                    top: mappedHeight,
                    width: '12px',
                    height: '12px',
                    borderRadius: '50%',
                    background: '#ffffff', // Burning bright white core core
                    boxShadow: '0 0 20px 8px rgba(100, 255, 218, 0.4)', // Secondary diffused green light casting
                    transform: 'translateY(-50%)', // Mathematically align vertically with the exact edge of the line
                }}
            />
        </div>
    );
};

export default TimelineLine;
