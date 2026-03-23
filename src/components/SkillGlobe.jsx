import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { 
    siJavascript, siTypescript, siReact, siTailwindcss, siNodedotjs, 
    siExpress, siPython, siMongodb, siPostgresql, siGit, siDocker, 
    siFigma, siMysql, siVercel, siHtml5, siCplusplus, siC
} from 'simple-icons';

const iconsData = [
    { icon: siJavascript, name: 'JavaScript' },
    { icon: siTypescript, name: 'TypeScript' },
    { icon: siReact, name: 'React' },
    { icon: siTailwindcss, name: 'Tailwind CSS' },
    { icon: siNodedotjs, name: 'Node.js' },
    { icon: siExpress, name: 'Express.js' },
    { icon: siPython, name: 'Python' },
    { custom: true, customText: 'Java', hex: '007396', name: 'Java' },
    { icon: siHtml5, name: 'HTML5' },
    { icon: siMongodb, name: 'MongoDB' },
    { icon: siPostgresql, name: 'PostgreSQL' },
    { icon: siGit, name: 'Git' },
    { custom: true, customText: 'AWS', hex: 'FF9900', name: 'AWS' },
    { icon: siDocker, name: 'Docker' },
    { icon: siFigma, name: 'Figma' },
    { icon: siCplusplus, name: 'C++' },
    { icon: siC, name: 'C' },
    { icon: siMysql, name: 'MySQL' },
    { icon: siVercel, name: 'Vercel' }
];

const getCustomSvgDataUri = (text, hexColor) => {
    const svgContent = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
        <rect width="100" height="100" rx="20" fill="#${hexColor}"/>
        <text x="50" y="55" font-family="Arial, sans-serif" font-size="28" font-weight="900" fill="#ffffff" text-anchor="middle" dominant-baseline="middle">${text}</text>
    </svg>`;
    return `data:image/svg+xml;base64,${btoa(svgContent)}`;
};

const getIconDataUri = (item) => {
    if (item.custom) return getCustomSvgDataUri(item.customText, item.hex);
    const svgContent = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="${item.icon.path}" fill="#${item.icon.hex}"/></svg>`;
    return `data:image/svg+xml;base64,${btoa(svgContent)}`;
};

const SkillGlobe = () => {
    const mountRef = useRef(null);
    const iconsRef = useRef([]);

    useEffect(() => {
        let renderer, scene, camera, globeGroup, animationFrameId;

        if (mountRef.current) {
            // Force-wipe any residual 'ghost' canvas from previous Vite Hot Module Reloads
            mountRef.current.innerHTML = '';
            
            scene = new THREE.Scene();
            globeGroup = new THREE.Group();
            scene.add(globeGroup);
            
            const width = mountRef.current.clientWidth || 800;
            const height = mountRef.current.clientHeight || 800;
            
            camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 2000);
            camera.position.z = 1000;

            renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
            renderer.setSize(width, height);
            mountRef.current.appendChild(renderer.domElement);

            // The absolute mathematical radius of the sphere
            const sphereRadius = 280; 
            const geometry = new THREE.IcosahedronGeometry(sphereRadius, 2);
            const material = new THREE.MeshBasicMaterial({ 
                color: 0x64ffda,
                wireframe: true,
                transparent: true,
                opacity: 0.6 
            });
            const sphere = new THREE.Mesh(geometry, material);
            globeGroup.add(sphere);

            // Calculate perfectly distributed coordinates exactly outside the wireframe
            // to definitively prove the nodes are ON the shell, not sunk inside it.
            const points = [];
            const phi = Math.PI * (3 - Math.sqrt(5)); 
            const htmlRadius = 290; // Mathematically 10px larger than the wireframe sphere
            for (let i = 0; i < iconsData.length; i++) {
                const y = 1 - (i / (iconsData.length - 1)) * 2; 
                const radiusAtY = Math.sqrt(1 - y * y); 
                const theta = phi * i;
                const x = Math.cos(theta) * radiusAtY;
                const z = Math.sin(theta) * radiusAtY;
                points.push(new THREE.Vector3(x * htmlRadius, y * htmlRadius, z * htmlRadius));
            }

            let isDragging = false;
            let previousMousePosition = { x: 0, y: 0 };
            let autoRotation = { x: 0.001, y: 0.002 };

            const onPointerDown = (e) => {
                isDragging = true;
                const clientX = e.touches ? e.touches[0].clientX : e.clientX;
                const clientY = e.touches ? e.touches[0].clientY : e.clientY;
                previousMousePosition = { x: clientX, y: clientY };
            };

            const onPointerMove = (e) => {
                if (!isDragging) return;
                const clientX = e.touches ? e.touches[0].clientX : e.clientX;
                const clientY = e.touches ? e.touches[0].clientY : e.clientY;
                const deltaMove = {
                    x: clientX - previousMousePosition.x,
                    y: clientY - previousMousePosition.y
                };

                globeGroup.rotation.y += deltaMove.x * 0.005;
                globeGroup.rotation.x += deltaMove.y * 0.005;

                previousMousePosition = { x: clientX, y: clientY };
            };

            const onPointerUp = () => {
                isDragging = false;
            };

            const element = mountRef.current;
            element.addEventListener('mousedown', onPointerDown);
            window.addEventListener('mousemove', onPointerMove);
            window.addEventListener('mouseup', onPointerUp);
            window.addEventListener('mouseleave', onPointerUp);
            element.addEventListener('touchstart', onPointerDown, { passive: true });
            window.addEventListener('touchmove', onPointerMove, { passive: true });
            window.addEventListener('touchend', onPointerUp);

            const vector = new THREE.Vector3();

            const animate = () => {
                animationFrameId = requestAnimationFrame(animate);
                
                if (!isDragging) {
                    globeGroup.rotation.y -= autoRotation.y;
                    globeGroup.rotation.x += autoRotation.x;
                }

                renderer.render(scene, camera);

                const halfWidth = mountRef.current ? mountRef.current.clientWidth / 2 : width / 2;
                const halfHeight = mountRef.current ? mountRef.current.clientHeight / 2 : height / 2;

                points.forEach((point, i) => {
                    vector.copy(point);
                    vector.applyMatrix4(globeGroup.matrixWorld);
                    
                    const depth = vector.z; 
                    
                    vector.project(camera);
                    
                    const x = (vector.x * halfWidth) + halfWidth;
                    const y = -(vector.y * halfHeight) + halfHeight;
                    
                    const normalizedDepth = (depth + htmlRadius) / (htmlRadius * 2); 
                    
                    const zIndex = Math.round(depth + 1000);
                    const scale = 0.5 + (normalizedDepth * 0.7); 
                    const opacity = 0.2 + (normalizedDepth * 0.8); 

                    // Direct highly-performant DOM mapping
                    const el = iconsRef.current[i];
                    if (el) {
                        el.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) scale(${scale})`;
                        el.style.zIndex = zIndex;
                        el.style.opacity = opacity;
                    }
                });
            };
            animate();

            const handleResize = () => {
                if (mountRef.current && renderer && camera) {
                    const newW = mountRef.current.clientWidth;
                    const newH = mountRef.current.clientHeight;
                    renderer.setSize(newW, newH);
                    camera.aspect = newW / newH;
                    camera.updateProjectionMatrix();
                }
            };
            window.addEventListener('resize', handleResize);

            const currentMount = mountRef.current;
            return () => {
                window.removeEventListener('resize', handleResize);
                window.removeEventListener('mousemove', onPointerMove);
                window.removeEventListener('mouseup', onPointerUp);
                window.removeEventListener('mouseleave', onPointerUp);
                window.removeEventListener('touchmove', onPointerMove);
                window.removeEventListener('touchend', onPointerUp);
                element.removeEventListener('mousedown', onPointerDown);
                element.removeEventListener('touchstart', onPointerDown);
                cancelAnimationFrame(animationFrameId);
                if (renderer) {
                    renderer.dispose();
                    if (currentMount) {
                        currentMount.innerHTML = '';
                    }
                }
            };
        }
    }, []);

    return (
        <div style={{ position: 'relative', width: '100%', maxWidth: '800px', height: '600px', display: 'flex', justifyContent: 'center', alignItems: 'center', cursor: 'grab' }}>
            <style>{`
                .globe-icon-node:hover {
                    transform: scale(1.3) !important;
                    filter: drop-shadow(0 0 15px rgba(100, 255, 218, 0.9));
                    z-index: 10000 !important;
                }
                .globe-icon-node:hover .globe-icon-img {
                    transform: translateY(-5px);
                }
            `}</style>
            <div ref={mountRef} style={{ 
                position: 'absolute', 
                inset: 0, 
                zIndex: 0,
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center'
            }} />
            <div style={{ position: 'absolute', inset: 0, zIndex: 1, pointerEvents: 'none' }}>
                {iconsData.map((item, i) => (
                    <div 
                        key={item.name} 
                        ref={(el) => (iconsRef.current[i] = el)}
                        style={{ 
                            position: 'absolute',
                            left: 0,
                            top: 0,
                            pointerEvents: 'auto',
                            opacity: 0,
                            transition: 'opacity 0.2s ease-out'
                        }}
                    >
                        <a 
                            href="#" 
                            className="globe-icon-node"
                            onClick={(e) => e.preventDefault()} 
                            style={{ 
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center', 
                                justifyContent: 'center', 
                                textDecoration: 'none', 
                                padding: '10px',
                                transition: 'transform 0.2s cubic-bezier(0.175, 0.885, 0.32, 1.275), filter 0.2s'
                            }}
                        >
                            <img 
                                src={getIconDataUri(item)} 
                                alt={item.name} 
                                width="44" 
                                height="44" 
                                className="globe-icon-img"
                                style={{ 
                                    display: 'block', 
                                    margin: '0 auto 8px auto',
                                    pointerEvents: 'none',
                                    transition: 'transform 0.2s'
                                }} 
                            />
                            <span style={{ 
                                color: 'var(--text-primary)', 
                                fontSize: '0.9rem', 
                                fontWeight: 800,
                                fontFamily: 'Inter, sans-serif',
                                textShadow: '0 2px 5px rgba(0,0,0,1), 0 0 15px rgba(0,0,0,0.8)',
                                whiteSpace: 'nowrap',
                                display: 'block'
                            }}>
                                {item.name}
                            </span>
                        </a>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default SkillGlobe;
