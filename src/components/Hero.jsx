import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';

const Hero = () => {
    const nameRef = useRef(null);

    useEffect(() => {
        const tl = gsap.timeline();
        tl.to(nameRef.current, {
            backgroundImage: "linear-gradient(45deg, #fff 0%, #3b82f6 100%)",
            duration: 2,
            ease: "none",
        });
    }, []);

    return (
        <section className="h-screen w-full flex flex-col justify-center items-center relative overflow-hidden bg-background">
            {/* Background Elements - Optional glowing orbs */}
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent/20 rounded-full blur-[128px] pointer-events-none" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-[128px] pointer-events-none" />

            <div className="container mx-auto px-6 text-center z-10">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.5 }}
                >
                    <h2 className="text-secondary text-sm md:text-base font-medium tracking-[0.2em] mb-4 uppercase">
                        Full-Stack Developer
                    </h2>
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, delay: 0.8 }}
                    className="text-5xl md:text-8xl lg:text-9xl font-display font-bold text-white mb-6 tracking-tight leading-none"
                >
                    SOUFIANE <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">AAYOUNI</span>
                </motion.h1>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 1.2 }}
                    className="max-w-2xl mx-auto"
                >
                    <p className="text-gray-400 text-lg md:text-xl leading-relaxed mb-10">
                        Innovation through collaboration is at the heart of my work.
                        Dedicated to empowering individuals and shaping the future through <span className="text-white">Web3 & AI</span>.
                    </p>

                    <div className="flex justify-center gap-6">
                        <a href="#work" className="px-8 py-3 bg-white text-black font-medium rounded-full hover:bg-gray-200 transition-colors">
                            View Work
                        </a>
                        <a href="#contact" className="px-8 py-3 border border-gray-700 text-white font-medium rounded-full hover:border-white transition-colors">
                            Contact Me
                        </a>
                    </div>
                </motion.div>
            </div>

            {/* Scroll indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2, duration: 1 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center"
            >
                <span className="text-xs text-gray-500 mb-2 uppercase tracking-widest">Scroll</span>
                <div className="w-[1px] h-12 bg-gradient-to-b from-gray-500 to-transparent"></div>
            </motion.div>
        </section>
    );
};

export default Hero;
