import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ShoppingBag, FlaskConical, Zap, Droplets } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const ingredients = [
    { id: 'pepperoni', name: 'Artisan Salami', details: 'Aged 45 days, spiced with Calabrian chili', icon: '🥓' },
    { id: 'mushrooms', name: 'Forest Fungi', details: 'Wild-harvested, sautéed in garlic butter', icon: '🍄' },
    { id: 'peppers', name: 'Flame Red Peppers', details: 'Char-grilled over oaken embers', icon: '🫑' },
    { id: 'olives', name: 'Estate Olives', details: 'Cold-pressed storage, hint of lemon', icon: '🫒' },
    { id: 'onions', name: 'Crystal Onions', details: 'Caramelized to sweet perfection', icon: '🧅' },
];

import useSoundEffect from '../hooks/useSoundEffect';

const Builder = () => {
    const [selectedIngredients, setSelectedIngredients] = useState([]);
    const [price, setPrice] = useState(0);
    const sectionRef = useRef(null);
    const basePrice = 45;
    const playSound = useSoundEffect();

    useEffect(() => {
        gsap.fromTo(sectionRef.current,
            { opacity: 0 },
            {
                opacity: 1,
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top center",
                    end: "top top",
                    scrub: true,
                }
            }
        );
    }, []);

    useEffect(() => {
        const targetPrice = basePrice + (selectedIngredients.length * 8.5);
        gsap.to({ val: price }, {
            val: targetPrice,
            duration: 1,
            ease: "expo.out",
            onUpdate: function () {
                setPrice(this.targets()[0].val);
            }
        });
    }, [selectedIngredients]);

    const toggleIngredient = (id) => {
        playSound('select');
        setSelectedIngredients(prev =>
            prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
        );
    };

    return (
        <section ref={sectionRef} className="min-h-screen w-full bg-black flex flex-col lg:flex-row items-center justify-between px-6 md:px-32 py-20 md:py-32 relative overflow-hidden">
            {/* Background Texture & Light */}
            <div className="absolute top-0 right-0 w-[500px] md:w-[800px] h-[500px] md:h-[800px] bg-pizza-reddish/5 blur-[100px] md:blur-[200px] rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none z-0"></div>
            <div className="absolute bottom-0 left-0 w-[400px] md:w-[600px] h-[400px] md:h-[600px] bg-pizza-gold/5 blur-[100px] md:blur-[150px] rounded-full translate-y-1/2 -translate-x-1/2 pointer-events-none z-0"></div>



            <div className="w-full lg:w-1/2 z-10 order-2 lg:order-1 mt-10 lg:mt-0">
                <div className="flex items-center gap-4 text-pizza-reddish mb-6 md:mb-10 group">
                    <FlaskConical className="w-5 h-5 md:w-6 md:h-6 animate-pulse" />
                    <span className="text-[10px] md:text-xs font-bold uppercase tracking-[0.4em] md:tracking-[0.6em]">Laboratory of Flavor</span>
                </div>

                <h2 className="text-5xl sm:text-7xl md:text-[8rem] font-display font-bold text-white mb-8 md:mb-12 leading-[0.9] md:leading-[0.85] tracking-tighter uppercase">
                    CRAFT YOUR<br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-200 to-gray-500 italic font-serif lowercase pr-10">legacy.</span>
                </h2>

                <div className="space-y-3 md:space-y-4 max-w-2xl">
                    {ingredients.map((ing) => (
                        <div
                            key={ing.id}
                            onClick={() => toggleIngredient(ing.id)}
                            onMouseEnter={() => playSound('hover')}
                            className={`
                                group relative flex items-center justify-between p-4 md:p-6 rounded-[1.5rem] cursor-pointer transition-all duration-500 border
                                ${selectedIngredients.includes(ing.id)
                                    ? 'bg-white text-black border-white shadow-[0_0_50px_rgba(255,255,255,0.1)]'
                                    : 'bg-black/40 text-gray-400 border-white/5 hover:border-white/20 hover:bg-white/5'}
                            `}
                        >
                            <div className="flex items-center gap-4 md:gap-6">
                                <span className={`text-2xl md:text-4xl transition-transform duration-500 ${selectedIngredients.includes(ing.id) ? 'scale-110 rotate-6' : 'group-hover:rotate-12 grayscale'}`}>{ing.icon}</span>
                                <div>
                                    <h4 className="text-lg md:text-xl font-bold tracking-tight mb-1">{ing.name}</h4>
                                    <p className={`text-[10px] md:text-xs ${selectedIngredients.includes(ing.id) ? 'text-black/60' : 'text-gray-600'} font-serif italic max-w-[200px] md:max-w-none`}>
                                        {ing.details}
                                    </p>
                                </div>
                            </div>

                            <div className={`w-10 h-10 md:w-12 md:h-12 rounded-full border flex items-center justify-center transition-all duration-500 ${selectedIngredients.includes(ing.id) ? 'border-black bg-black text-white' : 'border-white/10'}`}>
                                {selectedIngredients.includes(ing.id) ? <Zap className="w-4 h-4 md:w-5 md:h-5 fill-current" /> : <div className="w-1.5 h-1.5 rounded-full bg-white/10"></div>}
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-12 md:mt-16 flex flex-col md:flex-row items-center gap-8 md:gap-12">
                    <button className="magnetic group relative w-full md:w-auto flex items-center justify-center gap-6 bg-pizza-reddish text-white px-8 md:px-10 py-4 md:py-5 rounded-full text-lg md:text-xl font-bold transition-all hover:scale-105 active:scale-95 overflow-hidden">
                        <span className="relative z-10 flex items-center gap-4">
                            <ShoppingBag className="w-5 h-5 md:w-6 md:h-6" />
                            Seal the Recipe
                        </span>
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                    </button>

                    <div className="flex flex-col items-center md:items-start">
                        <span className="text-[9px] uppercase tracking-[0.6em] text-gray-600 mb-2 font-black">Investment</span>
                        <span className="text-3xl md:text-4xl font-display font-bold text-pizza-gold tracking-tighter">
                            ${price.toFixed(2)}
                        </span>
                    </div>
                </div>
            </div>

            {/* Premium Interactive Pizza Display */}
            <div className="w-full lg:w-1/2 flex items-center justify-center order-1 lg:order-2 mb-10 lg:mb-0 relative py-12 lg:h-auto">
                <div className="relative w-[280px] h-[280px] sm:w-[400px] sm:h-[400px] md:w-[650px] md:h-[650px]">
                    {/* Atmospheric Effects */}
                    <div className="absolute -inset-10 md:-inset-20 border border-white/5 rounded-full animate-[spin_60s_linear_infinite]"></div>
                    <div className="absolute -inset-5 md:-inset-10 border border-pizza-reddish/10 rounded-full animate-[spin_40s_linear_infinite_reverse]"></div>
                    <div className="absolute inset-0 bg-gradient-to-tr from-pizza-reddish/10 to-transparent rounded-full animate-pulse"></div>

                    {/* Lens Flare - Only on larger screens specifically placed */}
                    <div className="absolute top-0 left-1/4 w-1/2 h-1/4 bg-white/5 blur-3xl -rotate-45 pointer-events-none hidden md:block"></div>
                    <motion.div
                        layout
                        className="absolute inset-0 rounded-full shadow-[0_0_150px_rgba(0,0,0,1)] flex items-center justify-center overflow-hidden bg-cover bg-center border-[20px] border-[#080808] ring-1 ring-white/10"
                        style={{
                            backgroundImage: 'url(/assets/sequence/ezgif-frame-230.jpg)',
                            filter: 'contrast(1.15) brightness(1.05) saturate(1.1)',
                        }}
                    >
                        {/* Dramatic Vignette & Texture */}
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_40%,black_100%)] opacity-60"></div>
                        <div className="absolute inset-0 bg-gradient-to-tr from-black/40 via-transparent to-white/5 pointer-events-none"></div>

                        {/* Top Lens Flare / Gloss */}
                        <div className="absolute top-0 left-1/4 w-1/2 h-1/4 bg-white/5 blur-3xl -rotate-45 pointer-events-none"></div>


                        <AnimatePresence>
                            {selectedIngredients.map((id) => (
                                <motion.div
                                    key={id}
                                    initial={{ opacity: 0, y: -100, scale: 1.5, rotate: Math.random() * 90 - 45 }}
                                    animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
                                    exit={{ opacity: 0, scale: 0.5, rotate: 90, filter: "blur(10px)" }}
                                    transition={{ type: "spring", stiffness: 120, damping: 12 }}
                                    className="absolute inset-0 pointer-events-none"
                                >
                                    {[...Array(15)].map((_, i) => (
                                        <span
                                            key={i}
                                            className="absolute text-4xl md:text-6xl filter drop-shadow-[0_15px_15px_rgba(0,0,0,0.6)]"
                                            style={{
                                                top: `${50 + Math.sin(i * 24 * Math.PI / 180) * (30 + Math.random() * 12)}%`,
                                                left: `${50 + Math.cos(i * 24 * Math.PI / 180) * (30 + Math.random() * 12)}%`,
                                                transform: `translate(-50%, -50%) rotate(${i * 24 + Math.random() * 360}deg)`
                                            }}
                                        >
                                            {ingredients.find(item => item.id === id)?.icon}
                                        </span>
                                    ))}
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </motion.div>

                    {/* HUD Scan Line for Builder */}
                    <div className="absolute top-1/2 left-0 w-full h-[2px] bg-pizza-reddish/30 z-20 pointer-events-none animate-[scan_4s_ease-in-out_infinite] shadow-[0_0_15px_rgba(227,24,55,0.5)]"></div>
                </div>
            </div>


            <style>{`
                @keyframes scan {
                    0%, 100% { transform: translateY(-300px); opacity: 0; }
                    50% { transform: translateY(300px); opacity: 1; }
                }
            `}</style>
        </section >
    );
};

export default Builder;
