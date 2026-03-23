import React, { useEffect, useState } from 'react';
import { motion, useSpring } from 'framer-motion'; // motion used for motion.div

const BackgroundGlow = () => {
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

    const springConfig = { damping: 30, stiffness: 20, mass: 2 };
    const smoothX = useSpring(mousePosition.x, springConfig);
    const smoothY = useSpring(mousePosition.y, springConfig);

    useEffect(() => {
        const updateMousePosition = (e) => {
            setMousePosition({
                x: e.clientX,
                y: e.clientY
            });
        };

        window.addEventListener("mousemove", updateMousePosition);
        return () => window.removeEventListener("mousemove", updateMousePosition);
    }, []);

    return (
        <>
            <motion.div
                style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    width: '60vw',
                    height: '60vw',
                    borderRadius: '50%',
                    background: 'radial-gradient(circle, rgba(59, 130, 246, 0.03) 0%, rgba(59, 130, 246, 0.01) 30%, rgba(0, 0, 0, 0) 70%)',
                    filter: 'blur(100px)',
                    pointerEvents: 'none',
                    zIndex: -1,
                    x: smoothX,
                    y: smoothY,
                    translateX: '-50%',
                    translateY: '-50%'
                }}
            />
            <div
                style={{
                    position: 'fixed',
                    bottom: '-10%',
                    left: '-5%',
                    width: '50vw',
                    height: '50vw',
                    borderRadius: '50%',
                    background: 'radial-gradient(circle, rgba(59, 130, 246, 0.02) 0%, rgba(0, 0, 0, 0) 70%)',
                    filter: 'blur(120px)',
                    pointerEvents: 'none',
                    zIndex: -2,
                }}
            />
            <div
                style={{
                    position: 'fixed',
                    top: '-20%',
                    right: '-10%',
                    width: '70vw',
                    height: '70vw',
                    borderRadius: '50%',
                    background: 'radial-gradient(circle, rgba(59, 130, 246, 0.02) 0%, rgba(0, 0, 0, 0) 70%)',
                    filter: 'blur(150px)',
                    pointerEvents: 'none',
                    zIndex: -2,
                }}
            />
        </>
    );
};

export default BackgroundGlow;
