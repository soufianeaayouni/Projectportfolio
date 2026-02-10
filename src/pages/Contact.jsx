import React from 'react';

const ContactPage = () => {
    return (
        <div className="pt-32 pb-20 bg-background min-h-screen">
            <div className="container mx-auto px-6">

                {/* Header Section */}
                <div className="text-center mb-16 max-w-3xl mx-auto">
                    <h2 className="text-sm font-medium tracking-[0.2em] text-gray-400 uppercase mb-4">Contact</h2>
                    <h1 className="text-5xl md:text-6xl font-display font-bold text-white mb-6">Get in Touch</h1>
                    <p className="text-xl text-gray-400">
                        Have a question or need assistance? Feel free to reach out! We're here to help and would love to hear from you.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
                    {/* Left Column: Info & Details */}
                    <div>
                        <p className="text-gray-400 leading-relaxed mb-12">
                            I value your feedback and inquiries. Whether you have a project in mind, need technical support, or just want to say hello, I am ready to assist you. Simply fill out the contact form, send me an email, or connect with me on social media. I strive to respond as quickly as possible to ensure you get the support you need. Let's start a conversation!
                        </p>

                        <div className="space-y-8">
                            {/* Address */}
                            <div className="flex gap-4">
                                <div className="w-12 h-12 bg-accent/20 rounded-full flex items-center justify-center shrink-0 text-accent">
                                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                    </svg>
                                </div>
                                <div>
                                    <h4 className="text-white font-bold text-lg mb-1">My Address</h4>
                                    <p className="text-gray-400">Based in Fes, Morocco</p>
                                    <p className="text-gray-500 text-sm">Everywhere, but Fes remains home</p>
                                </div>
                            </div>

                            {/* Contact Info */}
                            <div className="flex gap-4">
                                <div className="w-12 h-12 bg-accent/20 rounded-full flex items-center justify-center shrink-0 text-accent">
                                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                    </svg>
                                </div>
                                <div>
                                    <h4 className="text-white font-bold text-lg mb-1">Contact</h4>
                                    <p className="text-gray-400">Mobile: +(212) 6 10 17 76 93</p>
                                    <p className="text-gray-400">Mail: contact@soufiane.com</p>
                                </div>
                            </div>

                            {/* Hours */}
                            <div className="flex gap-4">
                                <div className="w-12 h-12 bg-accent/20 rounded-full flex items-center justify-center shrink-0 text-accent">
                                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                </div>
                                <div>
                                    <h4 className="text-white font-bold text-lg mb-1">Working Hours</h4>
                                    <p className="text-gray-400">Monday – Friday: 08:00 – 17:00</p>
                                    <p className="text-gray-400">Saturday & Sunday: 08:00 – 12:00</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Contact Form */}
                    <div>
                        <h3 className="text-2xl font-bold text-white mb-6">Ready to Get Started?</h3>
                        <form className="space-y-6">
                            <div>
                                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Name *</label>
                                <input type="text" placeholder="Your name" className="w-full bg-transparent border border-white/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-accent transition-colors" />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Email *</label>
                                <input type="email" placeholder="Your email address" className="w-full bg-transparent border border-white/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-accent transition-colors" />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Phone (Optional)</label>
                                <input type="tel" placeholder="Your phone number" className="w-full bg-transparent border border-white/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-accent transition-colors" />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Message *</label>
                                <textarea rows="4" placeholder="Write your message..." className="w-full bg-transparent border border-white/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-accent transition-colors resize-none"></textarea>
                            </div>

                            <div className="pt-4 border-l-2 border-accent pl-4">
                                <button type="submit" className="group flex items-center justify-between w-full text-white font-bold uppercase tracking-wider hover:text-accent transition-colors">
                                    <span>Send Message</span>
                                    <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                    </svg>
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ContactPage;
