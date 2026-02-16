import React from 'react';
import { Plus, Star, ArrowUpRight, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';

const pizzas = [
    {
        name: "L'ORO DI NAPOLI",
        desc: "San Marzano D.O.P, Buffalo Mozzarella, 24k Gold Leaf flakes.",
        price: "$85",
        image: "/assets/sequence/ezgif-frame-200.jpg",
        category: "PRESTIGE",
        rating: 5.0
    },
    {
        name: "TRUFFLE NOIR",
        desc: "Winter Black Truffle, Crema di Parma, aged Balsamic pearls.",
        price: "$62",
        image: "/assets/sequence/ezgif-frame-210.jpg",
        category: "RESERVE",
        rating: 4.9
    },
    {
        name: "WAGYU STEAK",
        desc: "A5 Miyazaki Wagyu, caramelized shallots, organic rocket.",
        price: "$78",
        image: "/assets/sequence/ezgif-frame-220.jpg",
        category: "LIMITED",
        rating: 4.8
    },
    {
        name: "VESUVIO FIRE",
        desc: "Nduja, organic honey, spicy Salame from Calabria.",
        price: "$45",
        image: "/assets/sequence/ezgif-frame-230.jpg",
        category: "SIGNATURE",
        rating: 4.9
    },
];

const Menu = () => {
    return (
        <section className="min-h-screen w-full bg-transparent py-40 px-6 md:px-24 relative overflow-hidden">
            {/* Background Texture */}
            <div className="absolute inset-0 opacity-[0.02] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '60px 60px' }}></div>


            <div className="max-w-[1400px] mx-auto">
                <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-20 md:mb-32 gap-8 md:gap-12 border-b border-white/5 pb-12 md:pb-20">
                    <div className="max-w-3xl">
                        <div className="flex items-center gap-3 text-pizza-gold mb-4 md:mb-6">
                            <ShieldCheck className="w-4 h-4 md:w-5 md:h-5" />
                            <span className="text-[10px] md:text-xs font-bold uppercase tracking-[0.4em] md:tracking-[0.6em]">Authentic Certification</span>
                        </div>
                        <h2 className="text-5xl sm:text-7xl md:text-[8rem] lg:text-[10rem] font-display font-bold text-white leading-[0.9] md:leading-[0.85] tracking-tighter mb-6 md:mb-8">
                            LA COLLECTION<br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-pizza-gold to-white italic">PRIVÉE.</span>
                        </h2>
                    </div>
                    <div className="flex flex-col items-start lg:items-end gap-6">
                        <p className="text-gray-500 font-serif italic text-lg md:text-xl max-w-sm lg:text-right">
                            "A premium collection featuring only the finest and most exclusive ingredients."
                        </p>
                        <button className="group flex items-center gap-4 text-white font-bold uppercase tracking-widest text-xs md:text-sm py-3 md:py-4 px-8 md:px-10 border border-white/10 rounded-full hover:bg-white hover:text-black transition-all duration-500">
                            Explore Archive <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                        </button>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-20 gap-y-40">
                    {pizzas.map((pizza, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 100 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className={`group flex flex-col gap-10 hover-order ${index % 2 !== 0 ? 'md:mt-40' : ''}`}
                        >
                            {/* Image with Parallax Effect */}
                            <div className="relative w-full aspect-[4/5] overflow-hidden rounded-[4rem] bg-[#0a0a0a] shadow-[0_50px_100px_rgba(0,0,0,0.8)] border border-white/5">
                                <motion.img
                                    whileHover={{ scale: 1.08 }}
                                    transition={{ duration: 1.5, ease: "expo.out" }}
                                    src={pizza.image}
                                    alt={pizza.name}
                                    className="w-full h-full object-cover transition-all duration-1000 grayscale-[0.3] group-hover:grayscale-0 [image-rendering:auto] brightness-[0.9] group-hover:brightness-110 contrast-[1.1] saturate-[1.2]"
                                />
                                {/* Premium Gloss Overlay */}
                                <div className="absolute inset-0 bg-gradient-to-tr from-black/60 via-transparent to-white/10 opacity-40 group-hover:opacity-20 transition-opacity duration-700"></div>
                                <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.05),transparent_50%)]"></div>

                                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80 group-hover:opacity-40 transition-opacity"></div>

                                <div className="absolute top-10 left-10">
                                    <span className="px-8 py-3 bg-black/50 backdrop-blur-3xl border border-white/10 rounded-full text-[11px] font-bold tracking-[0.5em] text-pizza-gold uppercase shadow-2xl">
                                        {pizza.category}
                                    </span>
                                </div>
                            </div>

                            {/* Info */}
                            <div className="w-full flex flex-col py-4 px-6">
                                <div>
                                    <div className="flex items-center justify-between mb-8">
                                        <div className="flex items-center gap-2">
                                            {[...Array(5)].map((_, i) => (
                                                <Star key={i} className={`w-3 h-3 ${i < Math.floor(pizza.rating) ? 'text-pizza-gold fill-current' : 'text-white/10'}`} />
                                            ))}
                                            <span className="text-[10px] font-bold text-gray-600 ml-2 tracking-[0.2em]">{pizza.rating}</span>
                                        </div>
                                        <span className="text-[9px] font-black text-pizza-reddish tracking-[0.4em] uppercase">Limited Release</span>
                                    </div>
                                    <h3 className="text-6xl md:text-8xl font-display font-black text-white mb-8 tracking-tighter group-hover:translate-x-4 transition-transform duration-700 uppercase">
                                        {pizza.name}
                                    </h3>
                                    <p className="text-xl md:text-2xl text-gray-500 font-serif italic mb-12 leading-relaxed max-w-lg">
                                        "{pizza.desc}"
                                    </p>
                                </div>

                                <div className="mt-auto flex items-center justify-between border-t border-white/5 pt-12">
                                    <div className="flex flex-col">
                                        <span className="text-[9px] uppercase tracking-[0.5em] text-gray-700 mb-3 font-black">Reserve Price</span>
                                        <span className="text-5xl md:text-6xl font-display font-bold text-white tracking-tighter">{pizza.price}</span>
                                    </div>
                                    <button className="magnetic group w-20 h-20 md:w-24 md:h-24 bg-white text-black rounded-full flex items-center justify-center hover:bg-pizza-reddish hover:text-white transition-all duration-700 shadow-[0_20px_60px_rgba(0,0,0,0.5)] transform relative overflow-hidden">
                                        <Plus className="w-10 h-10 md:w-12 md:h-12 relative z-10" />
                                        <div className="absolute inset-0 bg-pizza-gold translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
                                    </button>
                                </div>
                            </div>

                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Float Element for Interest */}
            <div className="absolute -bottom-20 -right-20 w-[400px] h-[400px] border border-white/[0.03] rounded-full flex items-center justify-center animate-[spin_40s_linear_infinite]">
                <div className="w-4 h-4 bg-pizza-reddish rounded-full opacity-20"></div>
            </div>
        </section>
    );
};

export default Menu;
