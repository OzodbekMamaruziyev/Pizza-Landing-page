import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const stages = [
    {
        title: "The Ingredients", // Changed from Dough as we have toppings first in sequence
        description: "Explosion of fresh flavors.",
        image: "/assets/sequence/ezgif-frame-001.jpg",
    },
    {
        title: "The Oven",
        description: "Fired at 400°C for that perfect leopard-spotted crust.",
        image: "/assets/sequence/ezgif-frame-115.jpg",
    },
    {
        title: "The Result",
        description: "A masterpiece ready to be devoured.",
        image: "/assets/sequence/ezgif-frame-230.jpg",
    }
];

const Process = () => {
    const containerRef = useRef(null);
    const panelsRef = useRef([]);

    useEffect(() => {
        const panels = panelsRef.current;

        // Create a horizontal scroll or vertical stack pinned sequence
        // Design: Sticky scroll where text changes and image fades/slides

        const totalScroll = 300 * panels.length; // 300% viewport height per panel approx

        ScrollTrigger.create({
            trigger: containerRef.current,
            start: "top top",
            end: `+=${totalScroll}%`,
            pin: true,
            scrub: 1,
            // snap: 1 / (panels.length - 1),
            onUpdate: (self) => {
                // Logic to switch active class if needed, or let animations handle it
            }
        });

        panels.forEach((panel, i) => {
            gsap.fromTo(panel,
                { opacity: 0, y: 50 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 1,
                    scrollTrigger: {
                        trigger: containerRef.current,
                        start: `top top+=${i * 100}%`, // Staggered start based on global scroll
                        end: `top top+=${(i + 1) * 100}%`,
                        scrub: true,
                        toggleActions: "play reverse play reverse",
                    }
                }
            );

            // Fade out previous
            if (i > 0) {
                gsap.to(panels[i - 1], {
                    opacity: 0,
                    y: -50,
                    scrollTrigger: {
                        trigger: containerRef.current,
                        start: `top top+=${i * 100}%`,
                        end: `top top+=${i * 100 + 50}%`,
                        scrub: true
                    }
                })
            }
        });

        return () => {
            ScrollTrigger.getAll().forEach(t => t.kill());
        }
    }, []);

    return (
        <section ref={containerRef} className="h-screen w-full bg-pizza-black text-white flex overflow-hidden relative">
            {/* Left side: Text Content */}
            <div className="w-full md:w-1/2 flex items-center justify-center p-10 z-10 relative">
                {stages.map((stage, i) => (
                    <div
                        key={i}
                        ref={el => panelsRef.current[i] = el}
                        className="absolute inset-0 flex flex-col items-center justify-center text-center p-10 opacity-0"
                    >
                        <h2 className="text-5xl md:text-7xl font-display font-bold mb-6 text-pizza-orange">
                            {stage.title}
                        </h2>
                        <p className="text-xl md:text-2xl font-light text-gray-300 max-w-md">
                            {stage.description}
                        </p>
                    </div>
                ))}
            </div>

            {/* Right side: Visuals */}
            <div className="hidden md:flex w-1/2 items-center justify-center p-10 relative">
                {/* In the final version, this might sync with the main 3D interaction or show the static images */}
                <div className="w-full h-full relative">
                    {stages.map((stage, i) => (
                        <img
                            key={i}
                            src={stage.image}
                            alt={stage.title}
                            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500`}
                        // Logic to show/hide based on active index in React state if driven by ScrollTrigger callbacks
                        // For now handled by GSAP roughly or just static as the sequence handles visuals
                        />
                    ))}
                    {/* 
                    NOTE: 
                    If we use the main ScrollSequence background, this right side might be transparent 
                    or we overlay specific high-res details here.
                    For now, leaving as placeholder slots.
                */}
                </div>
            </div>
        </section>
    );
};

export default Process;
