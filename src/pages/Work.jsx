import React from 'react';
import Projects from '../components/Projects';

const WorkPage = () => {
    return (
        <div className="pt-32 pb-20 bg-background min-h-screen">
            <Projects />

            {/* Additional Showcase Grid */}
            <div className="container mx-auto px-6 mt-20">
                <h3 className="text-2xl font-display font-bold text-white mb-8">Design Exploration</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {[1, 2, 3, 4].map((item) => (
                        <div key={item} className="aspect-[3/4] bg-gray-900 rounded-xl overflow-hidden hover:ring-2 hover:ring-accent transition-all duration-300 cursor-pointer group">
                            <div className="w-full h-full bg-gradient-to-b from-transparent to-black/80 flex items-end p-4">
                                <span className="text-white font-medium opacity-0 group-hover:opacity-100 transition-opacity">Concept {item}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default WorkPage;
