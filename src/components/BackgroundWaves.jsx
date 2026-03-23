import React, { useState, useEffect, useRef } from 'react';

const BackgroundWaves = () => {
  const [vantaEffect, setVantaEffect] = useState(null);
  const vantaRef = useRef(null);

  useEffect(() => {
    let unmounted = false;
    
    // Dynamically load the scripts to bypass Vite module resolution issues with Vanta
    const loadScript = (src) => {
      return new Promise((resolve, reject) => {
        if (document.querySelector(`script[src="${src}"]`)) {
          resolve(); return;
        }
        const script = document.createElement('script');
        script.src = src;
        script.async = true;
        script.onload = resolve;
        script.onerror = reject;
        document.head.appendChild(script);
      });
    };

    const initVanta = async () => {
      try {
        if (!window.THREE) {
          await loadScript('https://cdnjs.cloudflare.com/ajax/libs/three.js/r134/three.min.js');
        }
        if (!window.VANTA) {
          await loadScript('https://cdn.jsdelivr.net/npm/vanta@latest/dist/vanta.waves.min.js');
        }
        
        if (!vantaEffect && window.VANTA && vantaRef.current && !unmounted) {
          setVantaEffect(
            window.VANTA.WAVES({
              el: vantaRef.current,
              mouseControls: true,
              touchControls: true,
              gyroControls: false,
              minHeight: 200.00,
              minWidth: 200.00,
              scale: 1.00,
              scaleMobile: 1.00,
              color: 0x070f1a, // Darker blue base to match theme
              shininess: 40.00,
              waveHeight: 12.00,
              waveSpeed: 0.85,
              zoom: 0.9
            })
          );
        }
      } catch (error) {
        console.error("Vanta load error:", error);
      }
    };

    initVanta();
    
    return () => {
      unmounted = true;
      if (vantaEffect) {
        vantaEffect.destroy();
      }
    };
  }, [vantaEffect]);

  // Set zIndex to -1 to ensure it renders behind absolutely everything in the DOM.
  // The global body background color has already been handled implicitly by stacking contexts.
  return <div ref={vantaRef} style={{ position: 'fixed', zIndex: -1, width: '100vw', height: '100vh', top: 0, left: 0, pointerEvents: 'none' }}></div>;
};

export default BackgroundWaves;
