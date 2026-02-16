import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
    const heroRef = useRef(null);
    const titleRef = useRef(null);
    const subtitleRef = useRef(null);
    const lineRef = useRef(null);
    const bgTextRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const tl = gsap.timeline();

            tl.from(".char", {
                y: 150,
                autoAlpha: 0,
                stagger: 0.05,
                duration: 1.5,
                ease: "expo.out",
            })
                .from(subtitleRef.current, {
                    x: -50,
                    opacity: 0,
                    duration: 1,
                    ease: "power3.out",
                }, "-=1")
                .from(lineRef.current, {
                    scaleX: 0,
                    duration: 1.5,
                    ease: "expo.inOut",
                }, "-=1");

            // Hero Mouse Follow Effect (Subtle)
            const handleMouseMove = (e) => {
                const { clientX, clientY } = e;
                const xPos = (clientX / window.innerWidth - 0.5) * 40;
                const yPos = (clientY / window.innerHeight - 0.5) * 40;

                gsap.to(".parallax-title", {
                    x: xPos,
                    y: yPos,
                    duration: 1,
                    ease: "power2.out"
                });
            };

            window.addEventListener('mousemove', handleMouseMove);

            // Hero Parallax & Fade
            gsap.to(heroRef.current, {
                scrollTrigger: {
                    trigger: heroRef.current,
                    start: "top top",
                    end: "bottom top",
                    scrub: true,
                },
                y: -100,
                opacity: 0,
            });

            // Parallax Background Text
            gsap.to(bgTextRef.current, {
                scrollTrigger: {
                    trigger: heroRef.current,
                    start: "top top",
                    end: "bottom top",
                    scrub: true,
                },
                x: -300,
                ease: "none"
            });

            return () => window.removeEventListener('mousemove', handleMouseMove);
        }, heroRef);

        return () => ctx.revert();
    }, []);

    const splitText = (text) => {
        return text.split("").map((char, i) => (
            <span key={i} className="char inline-block">{char}</span>
        ));
    };

    return (
        <section ref={heroRef} className="h-screen w-full flex flex-col justify-center relative overflow-hidden bg-transparent px-10 md:px-24">
            {/* Hero specific background effects */}
            <div className="absolute inset-0 z-0 pointer-events-none">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-[150%] bg-[radial-gradient(circle_at_center,rgba(227,24,55,0.03)_0%,transparent_50%)] animate-[pulse_10s_infinite_alternate]"></div>
            </div>

            {/* Background Decorative Text with Parallax */}
            <div ref={bgTextRef} className="absolute top-1/2 left-0 -translate-y-1/2 text-[20vw] font-display font-black text-white/[0.01] whitespace-nowrap pointer-events-none select-none uppercase">
                Artisan / Heritage / Passion
            </div>

            <div className="z-20 parallax-title">

                <p ref={subtitleRef} className="text-pizza-gold font-display text-xs md:text-lg uppercase tracking-[0.4em] md:tracking-[0.6em] mb-4 md:mb-8 font-black flex items-center gap-4 md:gap-6">
                    <span className="w-8 md:w-16 h-[1px] bg-pizza-gold/30"></span>
                    The 2026 Collection
                </p>

                <h1 ref={titleRef} className="text-[4rem] sm:text-[6rem] md:text-[10rem] lg:text-[16rem] font-display font-black text-white leading-[0.9] md:leading-[0.8] tracking-tighter mb-8 md:mb-12 overflow-hidden uppercase">
                    {splitText("PIZZA")}<br />
                    <span className="text-transparent border-t-0 bg-clip-text bg-gradient-to-r from-pizza-reddish to-pizza-gold italic ml-[0.05em] font-serif pr-4 md:pr-10">
                        {splitText("STORY.")}
                    </span>
                </h1>

                <div className="flex flex-col md:flex-row md:items-center gap-12 mt-10">
                    <div ref={lineRef} className="h-[1px] w-32 bg-white/10 origin-left"></div>
                    <p className="text-gray-500 font-serif italic text-2xl md:text-4xl max-w-2xl leading-relaxed">
                        "Every bite is a <span className="text-white not-italic font-sans font-black uppercase text-xl tracking-[0.2em] ml-2 underline decoration-pizza-reddish/40 underline-offset-8">Masterpiece</span> sculpted by fire and history."
                    </p>
                </div>
            </div>

            {/* Vertical Socials Label */}
            <div className="absolute right-12 bottom-24 origin-right rotate-90 text-[9px] uppercase tracking-[0.8em] text-gray-800 font-black hidden md:block">
                SCROLL TO IMMERSE
            </div>

            {/* Bottom Gradient Overlay */}
            <div className="absolute bottom-0 left-0 w-full h-[30vh] bg-gradient-to-t from-pizza-black to-transparent z-10"></div>
        </section>
    );
};


export default Hero;
