import React from 'react';

const About = () => {
    return (
        <section id="about" className="py-24 bg-background relative">
            <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
                <div>
                    <h2 className="text-secondary text-sm font-medium tracking-[0.2em] mb-6 uppercase">
                        About Me
                    </h2>
                    <h3 className="text-3xl md:text-4xl font-display font-bold text-white leading-tight mb-6">
                        Building digital products, brands, and experiences.
                    </h3>
                    <p className="text-gray-400 text-lg leading-relaxed mb-6">
                        My contribution is my truth. It builds community. It defines my role in helping something to advance. In fact, contribution is what Web3 is all about.
                    </p>
                    <p className="text-gray-400 text-lg leading-relaxed">
                        I'm dedicated to empowering individuals to take ownership and shape the future. Through Web3, I help build organizations that go beyond traditional boundaries. Let’s create a world where every idea can thrive.
                    </p>
                </div>

                <div className="relative">
                    <div className="aspect-square rounded-2xl overflow-hidden bg-gray-900 border border-gray-800 relative group">
                        <div className="absolute inset-0 bg-gradient-to-br from-accent/20 to-purple-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                        {/* Placeholder for an image or a 3D element */}
                        <div className="w-full h-full flex items-center justify-center text-gray-700">
                            <span className="text-9xl font-display font-bold opacity-10">AYN</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
