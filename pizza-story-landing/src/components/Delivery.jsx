import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Navigation, Globe, Clock, Box } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const Delivery = () => {
    const containerRef = useRef(null);
    const carRef = useRef(null);
    const textRef = useRef(null);

    useEffect(() => {
        const car = carRef.current;
        const container = containerRef.current;

        gsap.fromTo(car,
            { x: "-200%", opacity: 0, scale: 0.5 },
            {
                x: "200%",
                opacity: 0.8,
                scale: 1,
                ease: "none",
                scrollTrigger: {
                    trigger: container,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: 1.5,
                }
            }
        );

        gsap.from(textRef.current, {
            y: 100,
            opacity: 0,
            duration: 1.5,
            ease: "expo.out",
            scrollTrigger: {
                trigger: container,
                start: "top center",
            }
        });
    }, []);

    return (
        <section ref={containerRef} className="min-h-screen w-full bg-black relative overflow-hidden flex flex-col items-center justify-center py-40 luxury-mask">
            {/* Background Map Graphic (faded) */}
            <div className="absolute inset-0 opacity-[0.015] pointer-events-none select-none flex items-center justify-center animate-[spin_120s_linear_infinite]">
                <Globe className="w-[80vw] h-[80vw]" />
            </div>

            <div ref={textRef} className="z-10 text-center mb-32 px-6">
                <div className="flex justify-center mb-10">
                    <div className="p-8 bg-pizza-reddish/10 rounded-full border border-pizza-reddish/20 backdrop-blur-3xl shadow-[0_0_50px_rgba(227,24,55,0.2)]">
                        <Navigation className="w-12 h-12 text-pizza-reddish animate-pulse" />
                    </div>
                </div>
                <h2 className="text-5xl sm:text-7xl md:text-[120px] font-display font-bold text-white mb-6 md:mb-10 tracking-tighter uppercase leading-[0.9] md:leading-none">
                    PRECISION<br />
                    <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-gray-500 to-white">VELOCITY.</span>
                </h2>

                <div className="flex flex-wrap justify-center gap-16 mt-16 px-10 py-8 rounded-[3rem] border border-white/5 glass-panel">
                    <div className="flex flex-col items-center">
                        <Clock className="w-6 h-6 text-pizza-gold mb-3" />
                        <span className="text-[10px] uppercase tracking-[0.4em] text-gray-600 mb-1 font-black">Average Time</span>
                        <span className="text-3xl font-display font-bold text-white tracking-tighter">22:45 <span className="text-xs text-pizza-reddish">AVG</span></span>
                    </div>
                    <div className="w-[1px] h-16 bg-white/10 hidden md:block"></div>
                    <div className="flex flex-col items-center">
                        <Box className="w-6 h-6 text-pizza-gold mb-3" />
                        <span className="text-[10px] uppercase tracking-[0.4em] text-gray-600 mb-1 font-black">Packaging</span>
                        <span className="text-3xl font-display font-bold text-white tracking-tighter">THERMAL-LOCK</span>
                    </div>
                </div>
            </div>

            <div className="w-full relative h-[1px]">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>

                {/* Animated Vehicle / Courier Mark */}
                <div
                    ref={carRef}
                    className="absolute top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2 flex flex-col items-center"
                >
                    <div className="relative">
                        <div className="w-80 h-40 glass-panel rounded-[3rem] flex flex-col items-center justify-center p-8 shadow-[0_50px_100px_rgba(0,0,0,0.5)] border border-white/10">
                            <div className="flex items-center gap-4 mb-4">
                                <div className="w-3 h-3 bg-pizza-reddish rounded-full animate-ping"></div>
                                <span className="text-[11px] font-black tracking-[0.6em] text-white uppercase">IN_TRANSIT</span>
                            </div>
                            <div className="text-[10px] text-gray-500 font-mono tracking-widest">TRACK_ID: #PZA-77291-LX</div>
                        </div>
                        {/* Light Tail */}
                        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-96 h-1 bg-gradient-to-r from-pizza-reddish to-transparent -translate-x-full opacity-60"></div>
                    </div>
                </div>
            </div>

            <div className="mt-40 flex flex-col items-center gap-8">
                <p className="text-gray-500 font-serif italic text-2xl max-w-2xl text-center">"Our duty is not just speed, but perfect service."</p>
                <div className="h-40 w-[1px] bg-gradient-to-b from-pizza-reddish/40 via-white/20 to-transparent mt-10"></div>
            </div>

        </section>
    );
};

export default Delivery;
