import React from 'react';

const SkillsGrid = () => {
    // Skill data with SVGs and colors
    const skills = [
        { name: 'Git', color: '#F05032', icon: <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8"><path d="M23.546 10.93L13.067.452c-.604-.603-1.582-.603-2.188 0L8.708 2.627l2.76 2.76c.645-.215 1.379-.07 1.889.438.516.515.658 1.258.438 1.9l2.658 2.66c.645-.223 1.387-.078 1.9.435.721.72.721 1.884 0 2.604-.719.719-1.881.719-2.6 0-.539-.541-.674-1.337-.404-1.996L12.86 8.955v6.525c.176.086.342.203.488.348.713.721.713 1.885 0 2.605-.719.72-1.889.72-2.609 0-.719-.719-.719-1.889 0-2.609.444-.444 1.075-.605 1.655-.438V8.662l-2.097 2.1c.225.564.095 1.23-.357 1.684-.718.72-1.887.72-2.606 0-.722-.72-.722-1.885 0-2.605.474-.474 1.165-.604 1.745-.357l2.758-2.758-5.04-5.04L.454 13.066c-.604.604-.604 1.583 0 2.188l10.48 10.48c.604.604 1.582.604 2.188 0l10.48-10.48c.603-.603.603-1.582 0-2.188" /></svg> },
        { name: 'MongoDB', color: '#47A248', icon: <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8"><path d="M12.004-.004C6.208-.004 1.5 4.695 1.5 10.5c0 4.142 2.392 7.719 5.86 9.497.042.022.09-.009.09-.057V4.5c0-1.657 1.343-3 3-3s3 1.343 3 3v15.35c0 2.296-3.158 5.654-7.447 3.394-.124-.065-.262.039-.214.17.653 1.776 2.373 3.09 4.398 3.09 2.57 0 4.65-2.08 4.65-4.65V6c0-2.209 1.791-4 4-4s4 1.791 4 4v10.5c0 3.038-2.462 5.5-5.5 5.5-1.42 0-2.712-.54-3.673-1.427-.08-.073-.207-.066-.278.016l-.75.868c-.066.076-.06.19.013.257 1.234 1.139 2.875 1.836 4.688 1.836 3.866 0 7-3.134 7-7v-10.5C22.5 4.695 17.801-.004 12.004-.004z" /></svg> }, // Placeholder SVG (using generic leaf/shield shape for MongoDB visual)
        { name: 'JavaScript', color: '#F7DF1E', icon: <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8"><path d="M3 3h18v18H3V3zm12.55 12.9c-.31.42-.71.79-1.29.98-.38.16-.95.23-1.45.02-.33-.14-.58-.41-.75-.72-.19-.34-.23-.74-.22-1.12h-1.6c0 1.93.94 3.12 2.66 3.12 1.99 0 3-1.32 3-3.12h-1.6zm-5.18-.8c0-.75-.24-1.38-.84-1.63-.56-.23-1.29-.11-1.68.39l-1.07-.98c.67-1.12 2-1.35 3.17-.89 1.11.43 1.63 1.63 1.63 2.75v3.42h-1.58v-.62c-.37.56-1.05.77-1.68.74-1.32.06-2.29-.98-2.21-2.29.07-1.28 1.1-2.09 2.36-2.09.58 0 1.22.18 1.48.65l.41.52.01-.97z" /></svg> }, // Simple Block JS
        { name: 'TypeScript', color: '#3178C6', icon: <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8"><path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0H1.125zM17.96 15.65c.95 0 1.64.67 1.64 1.64v3.29h-1.64v-3.29c0-.97-.69-1.64-1.64-1.64-.95 0-1.64.67-1.64 1.64v3.29h-1.64v-6.58h1.64v1.07c.43-.72 1.26-1.19 2.17-1.19.06 0 .11 0 .17.01 1.75.14 2.94 1.7 2.94 3.48v3.21h-1.64v-3.21c0-.98-.67-1.64-1.64-1.64zM6.6 15.65c.95 0 1.64.67 1.64 1.64v3.29H6.6v-3.29c0-.97-.69-1.64-1.64-1.64-.95 0-1.64.67-1.64 1.64v3.29H1.68v-6.58h1.64v1.07c.43-.72 1.26-1.19 2.17-1.19.06 0 .11 0 .17.01 1.15.09 2.06.77 2.53 1.73h.05v-1.74h1.64v6.58h-1.64v-3.21c0-.98-.67-1.64-1.64-1.64z" /></svg> },
        { name: 'HTML5', color: '#E34F26', icon: <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8"><path d="M1.5 0h21l-1.91 21.563L11.977 24l-8.564-2.438L1.5 0zm7.031 9.75l-.232-2.718 10.059.003.23-2.622L5.412 4.41l.698 8.01h9.126l-.332 3.715-2.897.804-2.856-.792-.173-1.926h-2.698l.291 3.294 5.436 1.505 5.465-1.529.742-8.311H8.531z" /></svg> },
        { name: 'CSS3', color: '#1572B6', icon: <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8"><path d="M1.5 0h21l-1.91 21.563L11.977 24l-8.565-2.438L1.5 0zm17.09 4.413L5.41 4.41l.213 2.622 10.125.002-.255 2.716h-9.75l.24 2.733h9.195l-.678 7.997-2.908.804-2.903-.795-.219-2.222h-2.67l.363 3.593 5.428 1.483 5.378-1.503.957-10.957L18.59 4.413z" /></svg> },
        { name: 'React', color: '#61DAFB', icon: <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8"><path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S16.627 0 12 0zm0 2.182c1.69 0 3.25.43 4.545 1.182-1.127.873-1.89 2.145-2.09 3.582-1.346-.51-2.8-.51-4.146 0-.2-1.437-.964-2.71-2.09-3.582C9.55 2.61 11.11 2.182 12.8 2.182zm-4.909 2.51c.909.71 1.564 1.71 1.836 2.854-1.454.91-2.91 1.255-4.364 1.055-.51-1.455-.182-3.036.727-4.218 1.51-.546 3.127-.546 4.636 0 .31-.2.636-.364.982-.51-.31.255-.582.527-.818.818-.636 1.055-1.073 2.218-1.273 3.436-.964-.127-1.927-.455-2.855-.964.382-1.11 1.11-2.036 2.055-2.655zm9.818.2c.945.618 1.673 1.545 2.055 2.655-.927.51-1.89.836-2.855.964-.2-1.218-.636-2.382-1.273-3.436.964.51 1.836 1.255 2.545 2.164.31-.2.636-.364.982-.51-.31.255-.582.527-.818.818zM12 21.818c-1.69 0-3.255-.436-4.545-1.182 1.127-.873 1.89-2.145 2.09-3.582 1.346.51 2.8.51 4.146 0 .2 1.437.964 2.71 2.09 3.582-1.29.745-2.855 1.182-4.545 1.182z" /></svg> },
        { name: 'Redux', color: '#764ABC', icon: <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8"><path d="M12 0L1.75 6v12L12 24l10.25-6V6L12 0zm5.14 16.58l-5.14 2.85-5.14-2.85V10.88l5.14-2.85 5.14 2.85v5.7z" /></svg> }, // Simplified hexagon for Redux
        { name: 'Node.js', color: '#339933', icon: <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8"><path d="M12 0L1.6 6v12L12 24l10.4-6V6L12 0zm5.2 6.64l3.05 1.76v3.52L17.2 13.68V6.64zM6.8 6.64v7.04L3.75 11.92V8.4L6.8 6.64zm.8 8.35L12 17.5l4.4-2.51v2.51L12 20.06l-4.4-2.54v-2.53z" /></svg> }, // Simplified hex for Node
        { name: 'Figma', color: '#F24E1E', icon: <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8"><path d="M12 0c-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4-1.79-4-4-4zm-4 8c-2.21 0-4 1.79-4 4s1.79 4 4 4 1.79-4 4-4-1.79-4-4-4zm0 8c-2.21 0-4 1.79-4 4s1.79 4 4 4h4v-8H8zm8-8h4c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4v4zm0 8v4c0 2.21-1.79 4-4 4s-4-1.79-4-4v-4h8z" /></svg> },

    ];

    return (
        <section className="bg-black py-20 relative overflow-hidden">
            <div className="container mx-auto px-6 relative z-10">

                {/* Heading */}
                <div className="text-center mb-16">
                    <h2 className="text-2xl md:text-4xl font-display font-bold text-white mb-2">
                        You can find all the skills I have here.
                    </h2>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 max-w-5xl mx-auto mb-32">
                    {skills.map((skill, index) => (
                        <div key={index} className="flex flex-col items-center justify-center group">
                            <div className="w-20 h-20 md:w-24 md:h-24 bg-white/10 rounded-lg flex items-center justify-center hover:bg-white/20 transition-all duration-300 relative">
                                <span className="group-hover:scale-110 transition-transform duration-300" style={{ color: skill.color }}>
                                    {skill.icon}
                                </span>
                            </div>
                        </div>
                    ))}
                    {/* Add one more 'plus' item as in reference if needed, or keep it clean */}
                    <div className="flex flex-col items-center justify-center group">
                        <div className="w-20 h-20 md:w-24 md:h-24 bg-white/10 rounded-lg flex items-center justify-center hover:bg-white/20 transition-all duration-300">
                            <span className="text-accent text-4xl font-bold">+</span>
                        </div>
                    </div>
                </div>

                {/* Bottom Text Section: Support, Involvement, Collaboration */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">

                    {/* Illustration Placeholder (Left) */}
                    <div className="flex justify-center md:justify-end">
                        {/* Using a simple styled div circle to represent the illustration from the screenshot */}
                        <div className="w-64 h-64 bg-gradient-to-tr from-gray-800 to-black rounded-full flex items-center justify-center border border-white/10 relative overflow-hidden group">
                            <div className="absolute inset-0 bg-accent/5 mix-blend-overlay"></div>
                            {/* Mock Code visuals */}
                            <div className="text-green-500 font-mono text-xs opacity-50 p-6 leading-relaxed">
                                &lt;code&gt;<br />
                                &nbsp;&nbsp;const passion = true;<br />
                                &nbsp;&nbsp;while(alive) &#123;<br />
                                &nbsp;&nbsp;&nbsp;&nbsp;code();<br />
                                &nbsp;&nbsp;&#125;<br />
                                &lt;/code&gt;
                            </div>
                            {/* Skull/Face Icon Placeholder if strictly matching reference */}
                            <div className="absolute inset-0 flex items-center justify-center">
                                <svg className="w-24 h-24 text-white/10" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm0-14c-3.31 0-6 2.69-6 6s2.69 6 6 6 6-2.69 6-6-2.69-6-6-6zm0 10c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4z" />
                                </svg>
                            </div>
                        </div>
                    </div>

                    {/* Text Content (Right) */}
                    <div className="text-left">
                        <h3 className="text-3xl md:text-5xl font-display font-bold text-white mb-6 leading-tight">
                            Support,<br />
                            Involvement,<br />
                            Collaboration,
                        </h3>

                        {/* Breadcrumbs / Stats mock */}
                        <div className="flex gap-4 text-xs font-mono text-gray-500 mb-8 uppercase tracking-widest">
                            <span>My Tech</span>
                            <span>•</span>
                            <span>Community</span>
                            <span>•</span>
                            <span>Role</span>
                            <span>•</span>
                            <span>Impact</span>
                        </div>

                        <p className="text-gray-400 text-sm leading-relaxed max-w-md">
                            My contribution is my truth. It builds community. It defines my role in helping something to advance. In fact, contribution is what Web3 is all about.
                        </p>
                    </div>

                </div>

            </div>
        </section>
    );
};

export default SkillsGrid;
