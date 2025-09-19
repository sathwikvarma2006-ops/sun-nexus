import React from 'react'
import Hero from './Hero';
import AboutHome from './aboutHome';
import ProjectShowcase from './projectShowcase';
import WhyUs from './WhyUs';
import PlansWeOffer from './PlansWeOffer';
import InternshipAlert from './InternshipAlert';

const Home = () => {
    return (
        <div>
            <Hero />
            <AboutHome />
            <ProjectShowcase />
            <WhyUs />
            <InternshipAlert />
            <PlansWeOffer />
        </div>
    );
};


export default Home
