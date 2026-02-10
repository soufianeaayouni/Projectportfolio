import React from 'react';
import { Link } from 'react-router-dom';

const projects = [
    { title: 'Doc.Dash', category: 'Web Application', path: '/work' },
    { title: 'Veezen', category: 'Web Application', path: '/work' },
    { title: 'Asm.construction', category: 'Website', path: '/work' },
    { title: 'Lh Energies', category: 'Website', path: '/work' },
];

const SelectedWorks = () => {
    return (
        <section className="bg-black py-20 border-t border-white/10">
            <div className="container mx-auto px-6">

                <div className="flex justify-between items-end mb-16">
                    <h2 className="text-sm font-medium tracking-[0.2em] text-gray-400 uppercase">Selected Works</h2>
                    <Link to="/work" className="hidden md:flex items-center gap-2 text-white/50 hover:text-white transition-colors text-sm group">
                        See All Works
                        <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                    </Link>
                </div>

                <div className="flex flex-col">
                    {projects.map((project, index) => (
                        <div key={index} className="group border-b border-white/10 last:border-b-0">
                            <Link to={project.path} className="block py-12 md:py-16 flex flex-col md:flex-row justify-between items-start md:items-center">
                                <h3 className="text-4xl md:text-6xl font-display font-medium text-white group-hover:text-accent transition-colors duration-300">
                                    {project.title}
                                </h3>
                                <div className="mt-4 md:mt-0 flex items-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-4 group-hover:translate-y-0">
                                    <span className="text-gray-400 text-sm tracking-wider uppercase">{project.category}</span>
                                    <span className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white">
                                        <svg className="w-4 h-4 -rotate-45 group-hover:rotate-0 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                        </svg>
                                    </span>
                                </div>
                            </Link>
                        </div>
                    ))}
                </div>

                <div className="mt-12 md:hidden">
                    <Link to="/work" className="flex items-center gap-2 text-white/50 hover:text-white transition-colors text-sm group">
                        See All Works
                        <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                    </Link>
                </div>

            </div>
        </section>
    );
};

export default SelectedWorks;
