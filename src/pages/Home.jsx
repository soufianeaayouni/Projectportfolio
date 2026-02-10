import React from 'react';
import Hero from '../components/Hero';
import Skills from '../components/Skills';
import SkillsGrid from '../components/SkillsGrid';
import SelectedWorks from '../components/SelectedWorks';

const Home = () => {
    return (
        <div className="pt-20">
            <Hero />
            <SelectedWorks />
            <Skills />
            <SkillsGrid />
        </div>
    );
};

export default Home;
