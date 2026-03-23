import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion'; // motion and AnimatePresence used for motion components

const Preloader = ({ onComplete }) => {
    const [progress, setProgress] = useState(0);
    const [isVisible, setIsVisible] = useState(true);
    const [isComplete, setIsComplete] = useState(false);

    useEffect(() => {
        // Rapid counting logic (0 to 100)
        const interval = setInterval(() => {
            setProgress((prev) => {
                if (prev >= 100) {
                    clearInterval(interval);
                    setIsComplete(true);
                    
                    // Show "WELCOME" for 1.2 seconds, then trigger the exit transition
                    setTimeout(() => {
                        setIsVisible(false);
                        setTimeout(onComplete, 800); // Wait for the 0.8s slide-up exit transition to complete
                    }, 1200); 
                    
                    return 100;
                }
                return prev + Math.floor(Math.random() * 8) + 2; 
            });
        }, 50);

        return () => clearInterval(interval);
    }, [onComplete]);

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.div
                    initial={{ opacity: 1, y: 0 }}
                    // Dramatic slide UP transition to uncover the portfolio like a heavy curtain
                    exit={{ y: '-100vh', transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } }}
                    style={{
                        position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, zIndex: 9999,
                        backgroundColor: '#ffffff', // Forced pure white background
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        overflow: 'hidden'
                    }}
                >
                    {/* Massive Kinetic Scrolling Background Typography - Solid Black */}
                    <div style={{
                        position: 'absolute', top: '50%', left: 0, width: '200vw',
                        transform: 'translateY(-50%)',
                        whiteSpace: 'nowrap', opacity: 0.9, zIndex: 0,
                        pointerEvents: 'none'
                    }}>
                        <motion.h1 
                            animate={{ x: ['0%', '-50%'] }}
                            transition={{ repeat: Infinity, duration: 15, ease: "linear" }}
                            style={{
                                fontSize: 'clamp(5rem, 12vw, 15rem)',
                                fontWeight: 800, color: '#000000', margin: 0,
                                lineHeight: 1, letterSpacing: '-0.02em',
                                fontFamily: 'Inter, sans-serif'
                            }}
                        >
                            FULL STACK DEVELOPER • AI ENGINEER • PYTHON ENGINEER • FULL STACK DEVELOPER •
                        </motion.h1>
                    </div>

                    {/* Floating Central Loading Pod */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, ease: "easeOut" }}
                        style={{
                            background: '#000000', // Pure black pod
                            padding: '1.2rem 2.5rem',
                            borderRadius: '50px',
                            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                            width: '320px', // Fixed width to match proportions
                            boxShadow: '-12px 0 30px rgba(120, 50, 255, 0.5), 0 20px 40px rgba(0,0,0,0.3)', // Violet rim light effect from screenshot
                            zIndex: 10, position: 'relative'
                        }}
                    >
                        {/* Text: Switch to WELCOME on completion */}
                        <motion.div 
                            style={{ color: '#ffffff', fontSize: '0.9rem', fontWeight: 600, letterSpacing: '0.15em' }}
                        >
                            {isComplete ? 'WELCOME' : 'LOADING'}
                        </motion.div>

                        {/* Percentage and Block Cursor */}
                        <div style={{ color: '#ffffff', fontSize: '1rem', fontWeight: 500, fontFamily: 'monospace', display: 'flex', alignItems: 'center', gap: '6px' }}>
                            {progress}%
                            <motion.div 
                                animate={{ opacity: [1, 0, 1] }}
                                transition={{ repeat: Infinity, duration: 0.8 }}
                                style={{ width: '8px', height: '1.2rem', background: '#ffffff', display: 'inline-block' }} 
                            />
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default Preloader;
