import React, { useEffect, useRef } from 'react';

const ParticleNebula = () => {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        let animationFrameId;

        // Core Simulation Configurations
        const PARTICLE_COUNT = 850; // Dense, cinematic density
        const FOCAL_LENGTH = 400; // 3D Camera Lens Field of View
        const Z_LIMIT = 2000; // Absolute draw distance
        
        let width, height, centerX, centerY;
        let mouseX = 0, mouseY = 0;
        let targetMouseX = 0, targetMouseY = 0;

        const updateDimensions = () => {
            width = window.innerWidth;
            height = window.innerHeight;
            canvas.width = width;
            canvas.height = height;
            centerX = width / 2;
            centerY = height / 2;
            
            // Default mouse to center if offscreen
            if (targetMouseX === 0) {
                targetMouseX = centerX;
                targetMouseY = centerY;
                mouseX = centerX;
                mouseY = centerY;
            }
        };
        updateDimensions();
        window.addEventListener('resize', updateDimensions);

        // Core Mathematical 3D Particle Node
        // eslint-disable-next-line react-hooks/unsupported-syntax
        class Particle {
            constructor() {
                // Initialize positions deep inside the spherical volume
                this.x = (Math.random() - 0.5) * 3000;
                this.y = (Math.random() - 0.5) * 3000;
                this.z = Math.random() * Z_LIMIT;
                
                // Absolute structural layout base speeds
                this.vx = (Math.random() - 0.5) * 1.5;
                this.vy = (Math.random() - 0.5) * 1.5;
                this.vz = (Math.random() - 0.5) * 3 - 0.5; // Natural drift toward camera
                
                this.baseRadius = Math.random() * 3 + 0.5;
                
                // Color grading derived from the portfolio's defined aesthetic variables
                const colors = ['#64ffda', '#3b82f6', '#a855f7', '#8b5cf6', '#ffffff'];
                this.baseColor = colors[Math.floor(Math.random() * colors.length)];
                this.color = this.baseColor;
            }

            update() {
                // Natural Depth Decay
                this.z += this.vz; 
                // Loop particles passing behind camera back into the deep void
                if (this.z <= 0) {
                    this.z = Z_LIMIT;
                    this.x = (Math.random() - 0.5) * 3000;
                    this.y = (Math.random() - 0.5) * 3000;
                } else if (this.z > Z_LIMIT) {
                    this.z = 0;
                }

                this.x += this.vx;
                this.y += this.vy;

                // Mouse Gravity Interactivity (Project 3D position onto 2D viewport frame for collision tracking)
                const scale = FOCAL_LENGTH / (FOCAL_LENGTH + this.z);
                const projectedX = this.x * scale + centerX;
                const projectedY = this.y * scale + centerY;

                const dx = mouseX - projectedX;
                const dy = mouseY - projectedY;
                const distance = Math.sqrt(dx * dx + dy * dy);

                // Intense repelling force if mouse enters proximity sphere
                if (distance < 250) {
                    const force = (250 - distance) / 250;
                    // Violent structural kick away from cursor
                    this.vx -= (dx / distance) * force * 4;
                    this.vy -= (dy / distance) * force * 4;
                    // Thermochromic shift to pure white hot core
                    this.color = '#ffffff'; 
                } else {
                    // Bleed back to structural color passively
                    this.color = this.baseColor;
                }

                // Natural atmospheric friction to eventually calm down violent physics strikes
                this.vx *= 0.93;
                this.vy *= 0.93;

                // Global Galatical Rotation Matrix around Z-Axis (creates orbital sweeping visual)
                const angle = 0.001; 
                const sin = Math.sin(angle);
                const cos = Math.cos(angle);
                const newX = this.x * cos - this.y * sin;
                const newY = this.y * cos + this.x * sin;
                this.x = newX;
                this.y = newY;
            }

            draw() {
                // Raycast scale mapping
                const scale = FOCAL_LENGTH / (FOCAL_LENGTH + this.z);
                const x = this.x * scale + centerX;
                const y = this.y * scale + centerY;

                // Frustum Culling (Only paint if mapped onto active screen grid)
                if (x > 0 && x < width && y > 0 && y < height) {
                    const r = this.baseRadius * scale * 2.5; // Visual depth expansion
                    
                    ctx.beginPath();
                    ctx.arc(x, y, Math.max(0.1, r), 0, Math.PI * 2);
                    
                    // Atmospheric depth fog (Extinguishes light over long distances)
                    const alpha = 1 - (this.z / Z_LIMIT);
                    ctx.fillStyle = this.color;
                    ctx.globalAlpha = Math.max(0, alpha * 1.5); // Multiplier boosts near-field brightness
                    ctx.fill();
                }
            }
        }

        const particles = Array.from({ length: PARTICLE_COUNT }, () => new Particle());

        const handleMouseMove = (e) => {
            targetMouseX = e.clientX;
            targetMouseY = e.clientY;
        };
        window.addEventListener('mousemove', handleMouseMove);

        const render = () => {
            // Buttery 0-latency physical mouse interpolation
            mouseX += (targetMouseX - mouseX) * 0.15;
            mouseY += (targetMouseY - mouseY) * 0.15;

            // Base compositional clear using translucent black to leave trailing comet tails
            ctx.globalCompositeOperation = 'source-over';
            // #0b1121 equivalent is rgb(11, 17, 33)
            ctx.fillStyle = 'rgba(11, 17, 33, 0.45)'; 
            ctx.fillRect(0, 0, width, height);
            
            // Overlapping colors mathematically add together for neon blowing blooms
            ctx.globalCompositeOperation = 'screen'; 

            particles.forEach(p => {
                p.update();
                p.draw();
            });

            animationFrameId = requestAnimationFrame(render);
        };

        render();

        return () => {
            window.removeEventListener('resize', updateDimensions);
            window.removeEventListener('mousemove', handleMouseMove);
            cancelAnimationFrame(animationFrameId);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100vw',
                height: '100vh',
                zIndex: -2, // Pushed absolutely beneath all content
                pointerEvents: 'none' // Zero interference with DOM clicks
            }}
        />
    );
};

export default ParticleNebula;
