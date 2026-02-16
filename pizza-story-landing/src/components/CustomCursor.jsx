import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

const CustomCursor = () => {
    const cursorRef = useRef(null);
    const followerRef = useRef(null);
    const labelRef = useRef(null);

    useEffect(() => {
        const cursor = cursorRef.current;
        const follower = followerRef.current;
        const label = labelRef.current;

        const moveCursor = (e) => {
            const targets = document.querySelectorAll('.magnetic');
            let isMagnetic = false;

            targets.forEach(target => {
                const rect = target.getBoundingClientRect();
                const centerX = rect.left + rect.width / 2;
                const centerY = rect.top + rect.height / 2;
                const dist = Math.hypot(e.clientX - centerX, e.clientY - centerY);

                if (dist < 100) {
                    isMagnetic = true;
                    gsap.to(cursor, { x: centerX, y: centerY, duration: 0.2 });
                    gsap.to(follower, {
                        x: centerX,
                        y: centerY,
                        scale: 2.5,
                        borderWidth: "1px",
                        borderColor: "rgba(227, 24, 55, 0.5)",
                        duration: 0.3
                    });
                    gsap.to(target, {
                        x: (e.clientX - centerX) * 0.3,
                        y: (e.clientY - centerY) * 0.3,
                        duration: 0.3
                    });
                }
            });

            if (!isMagnetic) {
                gsap.to(cursor, { x: e.clientX, y: e.clientY, duration: 0.1 });
                gsap.to(follower, {
                    x: e.clientX,
                    y: e.clientY,
                    scale: 1,
                    duration: 0.3,
                    borderColor: "rgba(227, 24, 55, 0.5)"
                });
                gsap.to('.magnetic', { x: 0, y: 0, duration: 0.3 });
            }

            gsap.to(label, { x: e.clientX, y: e.clientY, duration: 0.15 });
        };

        const handleHover = (e) => {
            const isLens = e.target.closest('.lens-target');
            const isOrder = e.target.closest('.hover-order');

            gsap.to(follower, {
                scale: isOrder ? 10 : (isLens ? 10 : 3),
                backgroundColor: isOrder ? "#E31837" : (isLens ? "white" : "rgba(227, 24, 55, 0.2)"),
                mixBlendMode: isLens ? "difference" : "normal",
                duration: 0.5,
                ease: "expo.out"
            });

            if (isOrder) {
                gsap.to(label, { opacity: 1, scale: 1, duration: 0.3 });
            }
        };

        const handleUnhover = () => {
            gsap.to(follower, {
                scale: 1,
                backgroundColor: "transparent",
                mixBlendMode: "normal",
                duration: 0.3
            });
            gsap.to(label, { opacity: 0, scale: 0.5, duration: 0.3 });
        };

        window.addEventListener('mousemove', moveCursor);

        const interactives = document.querySelectorAll('button, a, .group, .lens-target, .hover-order');
        interactives.forEach(el => {
            el.addEventListener('mouseenter', handleHover);
            el.addEventListener('mouseleave', handleUnhover);
        });

        return () => {
            window.removeEventListener('mousemove', moveCursor);
        };
    }, []);

    return (
        <>
            <div
                ref={cursorRef}
                className="fixed top-0 left-0 w-2 h-2 bg-pizza-reddish rounded-full pointer-events-none z-[10000] mix-blend-difference"
                style={{ transform: 'translate(-50%, -50%)' }}
            />
            <div
                ref={followerRef}
                className="fixed top-0 left-0 w-8 h-8 border border-pizza-reddish/50 rounded-full pointer-events-none z-[9999]"
                style={{ transform: 'translate(-50%, -50%)' }}
            />
            <div
                ref={labelRef}
                className="fixed top-0 left-0 pointer-events-none z-[10001] opacity-0 scale-50 -translate-x-1/2 -translate-y-1/2"
            >
                <span className="text-[10px] font-black tracking-[0.3em] text-white uppercase">Order</span>
            </div>
        </>
    );
};

export default CustomCursor;
