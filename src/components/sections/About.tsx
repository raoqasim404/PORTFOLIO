import React from 'react';
import Pillars from './Pillars';
import ShowcaseParallax from './ShowcaseParallax';
import TechStack from './TechStack';

interface AboutProps {
  techStackRef?: React.RefObject<HTMLDivElement | null>;
}

const About: React.FC<AboutProps> = ({ techStackRef }) => {
  return (
    <>
      <Pillars />
      <ShowcaseParallax />
      <div ref={techStackRef}>
        <TechStack />
      </div>
    </>
  );
};

export default About;
