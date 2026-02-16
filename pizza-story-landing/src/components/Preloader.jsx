import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

const Preloader = ({ onComplete }) => {
    const component = useRef();

    useEffect(() => {
        let ctx = gsap.context(() => {
            const tl = gsap.timeline({
                onComplete: () => onComplete()
            });

            tl.fromTo(".progress", { scaleX: 0 }, { scaleX: 1, duration: 2, ease: "power4.inOut" })
                .to(".loader-text", { y: -20, opacity: 0, duration: 0.5 }, "-=0.2")
                .to(component.current, {
                    clipPath: "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)",
                    duration: 1.2,
                    ease: "expo.inOut"
                });
        }, component);
        return () => ctx.revert();
    }, [onComplete]);

    return (
        <div ref={component} className="fixed inset-0 z-[10000] bg-pizza-black flex flex-col items-center justify-center overflow-hidden">
            <div className="relative text-center">
                <div className="loader-text overflow-hidden mb-8">
                    <span className="block text-[10px] uppercase font-bold tracking-[1em] text-pizza-gold animate-pulse">
                        Symphony of Dough
                    </span>
                </div>
                <div className="w-64 h-[2px] bg-white/5 relative overflow-hidden">
                    <div className="progress absolute top-0 left-0 w-full h-full bg-pizza-reddish origin-left"></div>
                </div>
                <div className="mt-6">
                    <span className="text-[10px] text-gray-700 tracking-widest font-bold">EST. 2026</span>
                </div>
            </div>
        </div>
    );
};

export default Preloader;
