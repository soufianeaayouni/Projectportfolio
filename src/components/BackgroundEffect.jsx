import React from 'react';
import { motion } from 'framer-motion';

const BackgroundEffect = () => {
    return (
        <div className="fixed inset-0 z-[-1] overflow-hidden bg-black pointer-events-none">
            {/* Gradient Orb 1 */}
            <motion.div
                className="absolute w-[500px] h-[500px] bg-accent/10 rounded-full blur-[100px]"
                animate={{
                    x: [0, 100, 0],
                    y: [0, -50, 0],
                    scale: [1, 1.2, 1],
                }}
                transition={{
                    duration: 10,
                    repeat: Infinity,
                    ease: "easeInOut"
                }}
                style={{
                    top: '-10%',
                    left: '-10%',
                }}
            />

            {/* Gradient Orb 2 */}
            <motion.div
                className="absolute w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-[120px]"
                animate={{
                    x: [0, -100, 0],
                    y: [0, 100, 0],
                    scale: [1, 1.1, 1],
                }}
                transition={{
                    duration: 15,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 2
                }}
                style={{
                    bottom: '-10%',
                    right: '-10%',
                }}
            />

            {/* Subtle Grain Texture (Optional, adds a 'pro' feel) */}
            <div className="absolute inset-0 opacity-[0.03]"
                style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
                }}
            ></div>
        </div>
    );
};

export default BackgroundEffect;
