import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

const CustomCursor = () => {
    // Hide native cursor gracefully for custom
    useEffect(() => {
        document.body.style.cursor = 'none';
        const aTags = document.querySelectorAll('a, button, input, textarea');
        aTags.forEach(el => el.style.cursor = 'none');
        return () => {
            document.body.style.cursor = 'auto';
            aTags.forEach(el => el.style.cursor = 'auto');
        };
    }, []);

    const [isPointer, setIsPointer] = useState(false);
    
    // Core physical location (No Lag)
    const rawX = useMotionValue(-100);
    const rawY = useMotionValue(-100);

    // Filtered trailing ring location (Lag applied)
    const trailingX = useMotionValue(-100);
    const trailingY = useMotionValue(-100);

    // Spring physics configuration for the fluid trailing mechanics
    const springConfig = { damping: 20, stiffness: 300, mass: 0.5 };
    const cursorXSpring = useSpring(trailingX, springConfig);
    const cursorYSpring = useSpring(trailingY, springConfig);

    useEffect(() => {
        const moveCursor = (e) => {
            // Inner raw dot tracking instantly mapped
            rawX.set(e.clientX - 4); // 8px dot centered
            rawY.set(e.clientY - 4);
            
            // Outer ring sent to spring
            trailingX.set(e.clientX - 16); // 32px ring centered
            trailingY.set(e.clientY - 16);
        };

        const handleMouseOver = (e) => {
            // Scale up the cursor when hovering an interactive element
            const tag = e.target.tagName?.toLowerCase();
            const isClickable = ['a', 'button', 'input', 'textarea', 'select'].includes(tag) || 
                                e.target.closest('a') !== null || 
                                e.target.closest('button') !== null;
            setIsPointer(isClickable);
        };

        window.addEventListener('mousemove', moveCursor);
        window.addEventListener('mouseover', handleMouseOver);

        return () => {
            window.removeEventListener('mousemove', moveCursor);
            window.removeEventListener('mouseover', handleMouseOver);
        };
    }, [rawX, rawY, trailingX, trailingY]);

    return (
        <div style={{ pointerEvents: 'none', zIndex: 999999, position: 'fixed', inset: 0 }}>
            {/* Outer lagging fluid ring */}
            <motion.div
                style={{
                    position: 'absolute',
                    left: 0, top: 0,
                    width: '32px', height: '32px',
                    borderRadius: '50%',
                    border: '1.5px solid var(--accent-primary)',
                    x: cursorXSpring,
                    y: cursorYSpring,
                    // mixBlendMode allows highly visible contrast inversion
                    mixBlendMode: 'difference' 
                }}
                animate={{
                    scale: isPointer ? 1.8 : 1,
                    backgroundColor: isPointer ? 'rgba(100, 255, 218, 0.2)' : 'transparent'
                }}
                transition={{ duration: 0.2, ease: "easeOut" }}
            />
            
            {/* Inner static highly-responsive tracking dot */}
            <motion.div
                style={{
                    position: 'absolute',
                    left: 0, top: 0,
                    width: '8px', height: '8px',
                    borderRadius: '50%',
                    backgroundColor: 'var(--accent-primary)',
                    x: rawX,
                    y: rawY,
                    mixBlendMode: 'difference'
                }}
                animate={{
                    opacity: isPointer ? 0 : 1, // Phase out inner dot completely on hover states
                    scale: isPointer ? 0 : 1
                }}
                transition={{ duration: 0.15 }}
            />
        </div>
    );
};

export default CustomCursor;
