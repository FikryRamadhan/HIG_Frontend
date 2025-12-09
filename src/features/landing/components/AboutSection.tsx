// src/features/landing/components/AboutSection.tsx
import React from 'react';

const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-20 md:py-32 bg-white">
      <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="lg:pr-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-center lg:text-left">About PT Halim Inti Gahara</h2>
          <h3 className="text-2xl font-semibold mb-6 text-gold text-center lg:text-left">Forging Quality Since 2017</h3>
          <p className="text-lg text-gray-700 leading-relaxed">
            PT Halim Inti Gahara (HIG) is a holding company located in Jakarta Selatan and Tangerang Selatan, managing several subsidiaries specializing in <strong className="font-semibold">interior, furniture, and general manufacturing</strong>. Established in <strong className="font-semibold">2017</strong>, our mission is to deliver unparalleled quality and integrated solutions that set new standards in the industry.
          </p>
        </div>
        <div>
          {/* Replace this div with an actual image. For example, if you have an image at /public/images/office-concept.jpg */}
          {/* <img src="/images/office-concept.jpg" alt="Office, Workshop, or Interior Concept" className="w-full h-80 object-cover border-2 border-gold shadow-lg" /> */}
          <img
            src="./assets/logo.png" // Placeholder image
            alt="Office, Workshop, or Interior Concept"
            className="w-full h-80 object-cover border-2 border-gold shadow-lg"
          />
        </div>
      </div>
    </section>
  );
};

export default AboutSection;