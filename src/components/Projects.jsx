import React from 'react';
import { motion } from 'framer-motion';

const projects = [
    {
        title: "E-Commerce Platform",
        category: "Full-Stack • Next.js",
        image: "https://via.placeholder.com/600x400/111/333?text=Project+1",
    },
    {
        title: "AI Analysis Tool",
        category: "AI • Python • React",
        image: "https://via.placeholder.com/600x400/111/333?text=Project+2",
    },
    {
        title: "Web3 Dashboard",
        category: "Blockchain • Solidity",
        image: "https://via.placeholder.com/600x400/111/333?text=Project+3",
    },
    {
        title: "SaaS Application",
        category: "Laravel • Vue.js",
        image: "https://via.placeholder.com/600x400/111/333?text=Project+4",
    }
];

const Projects = () => {
    return (
        <section id="work" className="py-24 bg-background">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16">
                    <div>
                        <h2 className="text-secondary text-sm font-medium tracking-[0.2em] mb-4 uppercase">
                            Selected Work
                        </h2>
                        <h3 className="text-4xl md:text-5xl font-display font-bold text-white">
                            Featured Projects
                        </h3>
                    </div>
                    <a href="#" className="hidden md:block text-white border-b border-accent pb-1 hover:text-accent transition-colors">
                        View All Projects
                    </a>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="group cursor-pointer"
                        >
                            <div className="relative overflow-hidden rounded-xl mb-6 bg-gray-900 border border-gray-800">
                                <div className={`aspect-video w-full h-full bg-gradient-to-br from-gray-800 to-black group-hover:scale-105 transition-transform duration-700 ease-out flex items-center justify-center`}>
                                    <span className="text-4xl font-display font-bold opacity-10 group-hover:opacity-20 transition-opacity duration-500">{project.title.split(' ')[0]}</span>
                                </div>
                                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                    <span className="px-6 py-3 bg-white text-black rounded-full font-medium transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                                        View Case Study
                                    </span>
                                </div>
                            </div>
                            <h4 className="text-2xl font-bold text-white mb-2 group-hover:text-accent transition-colors">{project.title}</h4>
                            <p className="text-gray-400">{project.category}</p>
                        </motion.div>
                    ))}
                </div>

                <div className="mt-12 text-center md:hidden">
                    <a href="#" className="text-white border-b border-accent pb-1 hover:text-accent transition-colors">
                        View All Projects
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Projects;
