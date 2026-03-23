import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const ParallaxBackground = () => {
    const { scrollY } = useScroll();

    // Map scroll progress to subtle vertical movement at completely different fractional speeds.
    // This creates an optical illusion of vast deep Z-axis space (Parallax).
    const ySlow = useTransform(scrollY, [0, 3000], [0, -200]);
    const yMedium = useTransform(scrollY, [0, 3000], [0, -400]);
    const yFast = useTransform(scrollY, [0, 3000], [0, -700]);
    const yReverse = useTransform(scrollY, [0, 3000], [0, 200]); // Moves down slightly while scrolling down
    
    return (
        <div style={{ 
            position: 'fixed', 
            top: 0, left: 0, right: 0, bottom: 0, 
            zIndex: -1, // Stay behind strictly all explicit route content 
            overflow: 'hidden', 
            pointerEvents: 'none' 
        }}>
            {/* Soft Ambient Radiance Spotlights */}
            <motion.div style={{
                position: 'absolute', top: '15%', left: '5%',
                width: '400px', height: '400px', borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(100, 255, 218, 0.02) 0%, transparent 60%)',
                y: ySlow
            }} />
            <motion.div style={{
                position: 'absolute', top: '55%', right: '-5%',
                width: '550px', height: '550px', borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(59, 130, 246, 0.025) 0%, transparent 60%)',
                y: yFast
            }} />
            <motion.div style={{
                position: 'absolute', top: '75%', left: '20%',
                width: '350px', height: '350px', borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(167, 139, 250, 0.02) 0%, transparent 60%)',
                y: yReverse
            }} />
            
            {/* Deep Parallax Code Syntax Overlays */}
            <motion.div style={{
                position: 'absolute', top: '20%', right: '15%',
                fontSize: '5rem', color: 'rgba(255, 255, 255, 0.015)',
                fontWeight: 900, fontFamily: 'monospace',
                y: yFast, rotate: 15
            }}>{'{ }'}</motion.div>

            <motion.div style={{
                position: 'absolute', top: '45%', left: '8%',
                fontSize: '12rem', color: 'rgba(255, 255, 255, 0.01)',
                fontWeight: 900, fontFamily: 'monospace',
                y: yMedium, rotate: -15
            }}>{'</>'}</motion.div>

            <motion.div style={{
                position: 'absolute', top: '80%', right: '25%',
                fontSize: '7rem', color: 'rgba(255, 255, 255, 0.02)',
                fontWeight: 900, fontFamily: 'monospace',
                y: ySlow, rotate: 5
            }}>{'[ ]'}</motion.div>
            
            <motion.div style={{
                position: 'absolute', top: '90%', left: '12%',
                fontSize: '8rem', color: 'rgba(255, 255, 255, 0.015)',
                fontWeight: 900, fontFamily: 'monospace',
                y: yFast, rotate: -8
            }}>{'();'}</motion.div>

            {/* Subtle Grid / Structural elements floating */}
            <motion.div style={{
                position: 'absolute', top: '10%', left: '45%',
                width: '100px', height: '100px',
                border: '1px solid rgba(255,255,255,0.015)',
                borderRadius: '8px',
                y: yReverse, rotate: 45
            }} />
            <motion.div style={{
                position: 'absolute', top: '65%', right: '40%',
                width: '60px', height: '60px',
                border: '1px dashed rgba(100, 255, 218, 0.03)',
                borderRadius: '50%',
                y: yMedium
            }} />
        </div>
    );
};

export default ParallaxBackground;
