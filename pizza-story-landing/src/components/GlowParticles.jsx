import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

const GlowParticles = () => {
    const containerRef = useRef(null);

    useEffect(() => {
        const particles = containerRef.current.children;

        for (let i = 0; i < particles.length; i++) {
            const particle = particles[i];

            // Random initial position
            gsap.set(particle, {
                x: Math.random() * window.innerWidth,
                y: Math.random() * window.innerHeight,
                scale: 0.5 + Math.random() * 1.5,
                opacity: 0.1 + Math.random() * 0.3
            });

            // Gentle floating animation
            gsap.to(particle, {
                x: `+=${Math.random() * 200 - 100}`,
                y: `+=${Math.random() * 200 - 100}`,
                duration: 10 + Math.random() * 10,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut"
            });

            // Breathing effect
            gsap.to(particle, {
                opacity: 0.1,
                scale: "-=0.2",
                duration: 3 + Math.random() * 3,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut"
            });
        }
    }, []);

    return (
        <div ref={containerRef} className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
            <div className="absolute w-[400px] h-[400px] bg-pizza-reddish/10 blur-[120px] rounded-full" />
            <div className="absolute w-[300px] h-[300px] bg-pizza-gold/10 blur-[100px] rounded-full" />
            <div className="absolute w-[500px] h-[500px] bg-white/[0.03] blur-[150px] rounded-full" />
            <div className="absolute w-[350px] h-[350px] bg-pizza-reddish/5 blur-[110px] rounded-full" />
        </div>
    );
};

export default GlowParticles;
