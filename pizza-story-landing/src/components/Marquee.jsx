import React from 'react';

const Marquee = () => {
    return (
        <div className="w-full bg-black py-24 border-y border-white/5 overflow-hidden flex whitespace-nowrap relative side-mask">
            <div className="flex animate-[marquee_40s_linear_infinite] items-center">
                {[...Array(8)].map((_, i) => (
                    <div key={i} className="flex items-center">
                        <span className="text-8xl md:text-[12rem] font-display font-black text-transparent stroke-text px-12 uppercase tracking-tighter">
                            Artisan Excellence
                        </span>
                        <div className="w-4 h-4 bg-pizza-reddish rounded-full mx-10"></div>
                        <span className="text-8xl md:text-[12rem] font-display font-bold text-white px-12 uppercase tracking-tighter italic font-serif opacity-80">
                            Since 2026
                        </span>
                        <div className="w-4 h-4 bg-pizza-gold rounded-full mx-10"></div>
                    </div>
                ))}
            </div>

            <style>{`
                .stroke-text {
                    -webkit-text-stroke: 1px rgba(255, 255, 255, 0.1);
                }
                @keyframes marquee {
                    0% { transform: translateX(0); }
                    100% { transform: translateX(-50%); }
                }
            `}</style>
        </div>
    );
};

export default Marquee;
