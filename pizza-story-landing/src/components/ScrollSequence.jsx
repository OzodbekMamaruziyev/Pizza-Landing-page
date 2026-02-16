import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const frameCount = 232; // Total frames
const currentFrame = (index) =>
    `/assets/sequence/ezgif-frame-${index.toString().padStart(3, '0')}.jpg`;

const ScrollSequence = () => {
    const canvasRef = useRef(null);
    const containerRef = useRef(null);
    const [images, setImages] = useState([]);
    const [imagesLoaded, setImagesLoaded] = useState(false);

    // Preload images
    useEffect(() => {
        let loadedCount = 0;
        const imgs = [];

        for (let i = 1; i <= frameCount; i++) {
            const img = new Image();
            img.src = currentFrame(i);
            img.onload = () => {
                loadedCount++;
                if (loadedCount === frameCount) {
                    setImagesLoaded(true);
                }
            };
            imgs.push(img);
        }
        setImages(imgs);
    }, []);

    useEffect(() => {
        if (!imagesLoaded || !canvasRef.current) return;

        const canvas = canvasRef.current;
        const context = canvas.getContext('2d');

        // Set canvas dimensions
        canvas.width = 1920;
        canvas.height = 1080;

        const render = (index) => {
            // images array is 0-indexed, frames are 1-indexed in filename but we can map easily
            // Frame 1 -> images[0]
            if (images[index]) {
                context.clearRect(0, 0, canvas.width, canvas.height);
                // Draw image "cover" style
                const img = images[index];

                // Calculate aspect ratio specifically to "cover" the canvas
                const hRatio = canvas.width / img.width;
                const vRatio = canvas.height / img.height;
                const ratio = Math.max(hRatio, vRatio);

                const centerShift_x = (canvas.width - img.width * ratio) / 2;
                const centerShift_y = (canvas.height - img.height * ratio) / 2;

                context.drawImage(
                    img,
                    0, 0, img.width, img.height,
                    centerShift_x, centerShift_y, img.width * ratio, img.height * ratio
                );
            }
        };

        // Initial render
        render(0);

        const animation = { frame: 0 };

        gsap.to(animation, {
            frame: frameCount - 1,
            snap: "frame",
            ease: "none",
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top top",
                end: "+=500%", // 500% scroll distance relative to viewport height
                scrub: 0.5,
                pin: true,
                onUpdate: (self) => {
                    render(Math.round(animation.frame));
                }
            }
        });

        return () => {
            ScrollTrigger.getAll().forEach(t => t.kill());
        };
    }, [imagesLoaded, images]);

    return (
        <div ref={containerRef} className="relative w-full h-screen bg-pizza-black overflow-hidden">
            {!imagesLoaded && (
                <div className="absolute inset-0 flex items-center justify-center text-white z-50">
                    Loading Assets... {Math.round((images.filter(img => img.complete).length / frameCount) * 100)}%
                </div>
            )}
            <canvas
                ref={canvasRef}
                className="w-full h-full object-cover"
            />

            {/* Text Overlays synced with scroll could go here, managed by separate ScrollTriggers or logic */}
            <div className="absolute top-1/2 left-10 transform -translate-y-1/2 z-20 pointer-events-none mix-blend-difference">
                {/* Dynamic content updates based on scroll progress could appear here */}
            </div>
        </div>
    );
};

export default ScrollSequence;
