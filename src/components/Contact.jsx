import React from 'react';

const Contact = () => {
    return (
        <section id="contact" className="py-24 bg-background border-t border-gray-900">
            <div className="container mx-auto px-6">
                <div className="max-w-4xl mx-auto text-center">
                    <h2 className="text-secondary text-sm font-medium tracking-[0.2em] mb-6 uppercase">
                        Start a project
                    </h2>
                    <h3 className="text-4xl md:text-6xl font-display font-bold text-white mb-8 leading-tight">
                        Interested in working together? <br />
                        <span className="text-gray-500">Let's discuss your project.</span>
                    </h3>

                    <div className="flex flex-col md:flex-row justify-center items-center gap-6 mb-16">
                        <a href="mailto:contact@soufiane.com" className="px-8 py-4 bg-white text-black font-medium rounded-full hover:bg-gray-200 transition-colors text-lg">
                            Get in Touch
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
