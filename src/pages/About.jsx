import React from 'react';
import About from '../components/About';

const AboutPage = () => {
    return (
        <div className="pt-32 pb-20 bg-background min-h-screen">
            <About />

            {/* Education & Experience Section */}
            <div className="container mx-auto px-6 mt-20 mb-20">
                <h3 className="text-2xl font-display font-bold text-white mb-8">Education & Experience</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Card 1 */}
                    <div className="bg-white/5 border border-white/10 p-8 rounded-2xl hover:bg-white/10 transition-colors duration-300">
                        <span className="text-accent font-bold text-sm tracking-wider uppercase mb-2 block">2024 - Present</span>
                        <h4 className="text-xl font-bold text-white mb-2">Devwfs Program</h4>
                        <p className="text-gray-400 text-sm">Ista Al Adarissa Fes</p>
                        <p className="text-gray-500 text-sm mt-4">Full Stack Development focused on modern web technologies.</p>
                    </div>

                    {/* Card 2 */}
                    <div className="bg-white/5 border border-white/10 p-8 rounded-2xl hover:bg-white/10 transition-colors duration-300">
                        <span className="text-accent font-bold text-sm tracking-wider uppercase mb-2 block">2021 - 2023</span>
                        <h4 className="text-xl font-bold text-white mb-2">Preparatory Classes (CPGE)</h4>
                        <p className="text-gray-400 text-sm">Math & Physics</p>
                        <p className="text-gray-500 text-sm mt-4">Intensive training in advanced mathematics and physics.</p>
                    </div>

                    {/* Card 3 */}
                    <div className="bg-white/5 border border-white/10 p-8 rounded-2xl hover:bg-white/10 transition-colors duration-300 md:col-span-2">
                        <span className="text-accent font-bold text-sm tracking-wider uppercase mb-2 block">2021</span>
                        <h4 className="text-xl font-bold text-white mb-2">Baccalaureate</h4>
                        <p className="text-gray-400 text-sm">Science Math</p>
                        <p className="text-gray-500 text-sm mt-4">Graduated with honors, focusing on mathematical sciences.</p>
                    </div>
                </div>
            </div>

            {/* Technical Skills Section */}
            <div className="container mx-auto px-6 mt-20">
                <h3 className="text-2xl font-display font-bold text-white mb-8">Technical Skills</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Languages */}
                    <div>
                        <h4 className="text-lg font-bold text-gray-300 mb-4">Languages</h4>
                        <div className="flex flex-wrap gap-3">
                            {['JavaScript (ES6+)', 'TypeScript', 'PHP', 'Python', 'HTML5', 'CSS3', 'SQL'].map((skill) => (
                                <span key={skill} className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-sm text-gray-300 hover:bg-white/10 hover:border-accent transition-all duration-300 cursor-default">
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* Frameworks & Libraries */}
                    <div>
                        <h4 className="text-lg font-bold text-gray-300 mb-4">Frameworks & Libraries</h4>
                        <div className="flex flex-wrap gap-3">
                            {['React', 'Next.js', 'Laravel', 'Tailwind CSS', 'Framer Motion', 'GSAP', 'Three.js'].map((skill) => (
                                <span key={skill} className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-sm text-gray-300 hover:bg-white/10 hover:border-accent transition-all duration-300 cursor-default">
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* Tools & DevOps */}
                    <div>
                        <h4 className="text-lg font-bold text-gray-300 mb-4">Tools & DevOps</h4>
                        <div className="flex flex-wrap gap-3">
                            {['Git', 'Docker', 'AWS', 'PostgreSQL', 'GraphQL', 'Vite', 'Figma'].map((skill) => (
                                <span key={skill} className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-sm text-gray-300 hover:bg-white/10 hover:border-accent transition-all duration-300 cursor-default">
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* Concepts */}
                    <div>
                        <h4 className="text-lg font-bold text-gray-300 mb-4">Concepts</h4>
                        <div className="flex flex-wrap gap-3">
                            {['REST API', 'MVC Architecture', 'Agile/Scrum', 'Responsive Design', 'Web3', 'AI Integration'].map((skill) => (
                                <span key={skill} className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-sm text-gray-300 hover:bg-white/10 hover:border-accent transition-all duration-300 cursor-default">
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
            {/* Ready to Collaborate CTA */}
            <div className="container mx-auto px-6 mt-32 mb-12 text-center">
                <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-6">Ready to Collaborate?</h2>
                <p className="text-gray-400 text-lg mb-8 max-w-2xl mx-auto">
                    I'm always open to discussing new projects, creative ideas or opportunities to be part of your vision.
                </p>
                <a href="/contact" className="inline-flex items-center gap-2 text-white font-bold uppercase tracking-wider hover:text-accent transition-colors group">
                    <div className="w-1 h-8 bg-accent mr-2 group-hover:h-12 transition-all duration-300"></div>
                    Get In Touch
                    <svg className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                </a>
            </div>
        </div>
    );
};

export default AboutPage;
