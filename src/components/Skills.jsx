import React from 'react';
import { motion } from 'framer-motion';

const skills = [
    "React", "Next.js", "Laravel", "Node.js", "TailwindCSS",
    "Three.js", "GSAP", "Framer Motion", "Web3", "AI Integration",
    "TypeScript", "PostgreSQL", "GraphQL", "Docker", "AWS"
];

const Skills = () => {
    return (
        <section className="py-20 bg-background overflow-hidden relative">
            <div className="container mx-auto px-6 mb-12">
                <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-2">Technical Arsenal</h2>
                <div className="w-20 h-1 bg-accent"></div>
            </div>

            {/* Marquee Effect */}
            <div className="relative">
                <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-background to-transparent z-10"></div>
                <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-background to-transparent z-10"></div>

                <div className="flex overflow-hidden group">
                    <motion.div
                        className="flex gap-4 py-8 whitespace-nowrap"
                        animate={{ x: [0, -1000] }}
                        transition={{
                            repeat: Infinity,
                            duration: 30,
                            ease: "linear",
                            repeatType: "loop"
                        }}
                    >
                        {[...skills, ...skills, ...skills].map((skill, index) => (
                            <div
                                key={index}
                                className="px-6 py-3 bg-white/5 border border-white/10 rounded-full text-xl md:text-2xl font-display font-bold text-gray-300 hover:text-white hover:bg-white/10 hover:border-accent transition-all duration-300 cursor-default"
                            >
                                {skill}
                            </div>
                        ))}
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Skills;
