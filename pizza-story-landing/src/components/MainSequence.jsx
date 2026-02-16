import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronDown, Sparkles, Target, Scan, ShieldCheck, Droplets, Zap } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const frameCount = 232;
const currentFrame = (index) =>
    `/assets/sequence/ezgif-frame-${index.toString().padStart(3, '0')}.jpg`;

const stages = [
    {
        frameRange: [0, 40],
        side: "left",
        title: "Pure Flour",
        subtitle: "The Foundation",
        description: "The finest Italian '00' grade wheat flour.",
        icon: <Target className="w-6 h-6" />
    },
    {
        frameRange: [41, 80],
        side: "right",
        title: "Volcano Sauce",
        subtitle: "Natural Ingredients",
        description: "Sweet tomatoes ripened on the slopes of Mount Vesuvius.",
        icon: <Droplets className="w-6 h-6" />
    },
    {
        frameRange: [81, 115],
        side: "left",
        title: "Dough Art",
        subtitle: "Art of Dough",
        description: "Dough cold-fermented for 24 hours.",
        icon: <Scan className="w-6 h-6" />
    },
    {
        frameRange: [116, 155],
        side: "right",
        title: "Golden Heat",
        subtitle: "Magic of Fire",
        description: "Baking at 400 degrees in a wood-fired flame.",
        icon: <Zap className="w-6 h-6" />
    },
    {
        frameRange: [156, 195],
        side: "left",
        title: "Rich Aroma",
        subtitle: "Aromatic Scent",
        description: "A harmony of fresh basil and olive oil.",
        icon: <Sparkles className="w-6 h-6" />
    },
    {
        frameRange: [196, 232],
        side: "right",
        title: "Fine Art",
        subtitle: "The Final Masterpiece",
        description: "A true piece of art prepared especially for you.",
        icon: <ShieldCheck className="w-6 h-6" />
    }
];

const MainSequence = () => {
    const containerRef = useRef(null);
    const canvasRef = useRef(null);
    const [images, setImages] = useState([]);
    const [imagesLoaded, setImagesLoaded] = useState(false);
    const [loadingProgress, setLoadingProgress] = useState(0);

    useEffect(() => {
        let loadedCount = 0;
        const imgs = [];
        for (let i = 1; i <= frameCount; i++) {
            const img = new Image();
            img.src = currentFrame(i);
            img.onload = () => {
                loadedCount++;
                setLoadingProgress(Math.round((loadedCount / frameCount) * 100));
                if (loadedCount === frameCount) setImagesLoaded(true);
            };
            imgs.push(img);
        }
        setImages(imgs);
    }, []);

    useEffect(() => {
        if (!imagesLoaded || !canvasRef.current) return;

        const ctx = gsap.context(() => {
            const canvas = canvasRef.current;
            const context = canvas.getContext('2d');
            canvas.width = 1920;
            canvas.height = 1080;

            const render = (index) => {
                if (images[index]) {
                    const img = images[index];
                    const hRatio = canvas.width / img.width;
                    const vRatio = canvas.height / img.height;
                    const ratio = Math.max(hRatio, vRatio);
                    const shiftX = (canvas.width - img.width * ratio) / 2;
                    const shiftY = (canvas.height - img.height * ratio) / 2;
                    context.clearRect(0, 0, canvas.width, canvas.height);
                    context.drawImage(img, 0, 0, img.width, img.height, shiftX, shiftY, img.width * ratio, img.height * ratio);
                }
            };

            render(0);

            const animation = { frame: 0 };

            // Initial state: hide all items
            stages.forEach((_, i) => gsap.set(`.stage-item-${i}`, { autoAlpha: 0, y: 30 }));

            const masterTl = gsap.timeline({
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top top",
                    end: "+=1500%", // Longer scroll distance for better reading
                    pin: true,
                    scrub: 1.2,
                    onUpdate: () => render(Math.round(animation.frame))
                }
            });

            // Master Track: Image frames
            masterTl.to(animation, {
                frame: frameCount - 1,
                ease: "none",
                duration: frameCount
            }, 0);

            // Synchronized Track: Text stages
            stages.forEach((stage, i) => {
                const start = stage.frameRange[0];
                const end = stage.frameRange[1];
                const duration = end - start;
                const transition = Math.max(8, duration * 0.25); // Smoother, longer transition

                // Parallax Effect: Move text slightly UP as we scroll down
                masterTl.fromTo(`.stage-item-${i}`,
                    { y: 100 },
                    { y: -100, ease: "none", duration: duration },
                    start
                );

                // Enter animation
                masterTl.fromTo(`.stage-item-${i}`, {
                    autoAlpha: 0,
                    scale: 0.9,
                    filter: "blur(15px)",
                    x: stage.side === 'left' ? -50 : 50
                }, {
                    autoAlpha: 1,
                    scale: 1,
                    x: 0,
                    filter: "blur(0px)",
                    duration: transition,
                    ease: "power3.out"
                }, start);

                // Exit animation
                masterTl.to(`.stage-item-${i}`, {
                    autoAlpha: 0,
                    scale: 1.1,
                    filter: "blur(20px)",
                    // y is handled by parallax tween
                    duration: transition,
                    ease: "power2.in"
                }, end - transition);
            });

            // Section Reveal (independent)
            gsap.fromTo(containerRef.current,
                { clipPath: "circle(0% at 50% 50%)" },
                {
                    clipPath: "circle(150% at 50% 50%)",
                    duration: 1,
                    scrollTrigger: {
                        trigger: containerRef.current,
                        start: "top bottom",
                        end: "top top",
                        scrub: true,
                    }
                }
            );




        }, containerRef);

        return () => ctx.revert();
    }, [imagesLoaded, images]);

    if (!imagesLoaded) return (
        <div className="h-screen w-full bg-pizza-black flex flex-col items-center justify-center">
            <div className="w-24 h-[1px] bg-white/10 relative overflow-hidden">
                <div className="absolute top-0 left-0 h-full bg-pizza-reddish" style={{ width: `${loadingProgress}%` }}></div>
            </div>
            <div className="mt-4 font-display text-[10px] tracking-[0.5em] text-gray-500 uppercase">System Loading {loadingProgress}%</div>
        </div>
    );

    return (
        <div ref={containerRef} className="relative w-full h-screen bg-transparent overflow-hidden z-20">
            <canvas
                ref={canvasRef}
                className="w-full h-full object-cover opacity-100"
                style={{ imageRendering: 'crisp-edges' }}
            />

            {/* Premium Overlays: Gradient only for better performance */}
            <div className="absolute top-0 left-0 w-full h-[20vh] bg-gradient-to-b from-black/80 via-black/40 to-transparent z-10 pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 w-full h-[25vh] bg-gradient-to-t from-black/80 via-black/40 to-transparent z-10 pointer-events-none"></div>


            <div className="absolute inset-0 pointer-events-none z-[100] flex items-center">
                <div className="w-full px-10 md:px-40 relative h-full flex items-center">
                    {stages.map((stage, i) => (
                        <div
                            key={i}
                            className={`stage-item-${i} absolute flex flex-col
                                ${stage.side === 'left' ? 'items-start text-left left-10 md:left-40' : 'items-end text-right right-10 md:right-40'}`}
                        >

                            <div className={`flex items-center gap-4 text-pizza-reddish mb-4 md:mb-8 ${stage.side === 'right' ? 'flex-row-reverse' : ''}`}>
                                <div className="p-3 md:p-4 bg-pizza-black/40 backdrop-blur-md border border-pizza-reddish/30 rounded-2xl shadow-xl">
                                    {stage.icon}
                                </div>
                                <div className="flex flex-col">
                                    <span className="text-[10px] md:text-xs font-black uppercase tracking-[0.2em] md:tracking-[0.4em] text-pizza-gold">{stage.subtitle}</span>
                                    <div className="h-px w-full bg-pizza-reddish/30 mt-1"></div>
                                </div>
                            </div>
                            <h2 className="text-5xl sm:text-7xl md:text-[10rem] font-display font-bold text-white mb-4 md:mb-8 leading-[0.9] md:leading-[0.85] italic uppercase tracking-tighter drop-shadow-2xl text-shadow-lg">
                                {stage.title}
                            </h2>
                            <p className={`text-lg sm:text-2xl md:text-3xl text-gray-400 font-serif italic leading-relaxed max-w-xs md:max-w-xl ${stage.side === 'right' ? 'text-right' : 'text-left'} drop-shadow-lg bg-black/20 md:bg-transparent backdrop-blur-sm md:backdrop-blur-none p-2 md:p-0 rounded-lg`}>
                                "{stage.description}"
                            </p>
                        </div>
                    ))}
                </div>
            </div>

            <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 z-40">
                <div className="w-[1px] h-12 bg-gradient-to-b from-white/0 via-white/50 to-white/0 animate-pulse"></div>
                <div className="text-[9px] uppercase tracking-[0.6em] text-white/50">Discovery Sequence</div>
            </div>
        </div>
    );
};

export default MainSequence;
