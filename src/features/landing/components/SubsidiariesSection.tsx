// src/features/landing/components/SubsidiariesSection.tsx
import React from 'react';
import SubsidiaryCard from '../../../components/ui/SubsidiaryCard';
const subsidiariesData = [
  { initial: 'X', name: 'XIONCO', description: 'Minimalist and functional furniture.' },
  { initial: 'C', name: 'Classy Interior', description: 'Interior architecture and design planning.' },
  { initial: 'B', name: 'Bicca', description: 'Furniture & manufacturing.' },
  { initial: 'Y', name: 'BYX', description: 'General manufacturing.' },
];

const SubsidiariesSection: React.FC = () => {
  return (
    <section id="subsidiaries" className="py-20 md:py-32 bg-gray-900 text-white">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold mb-16 text-center text-gold">Our Subsidiaries</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {subsidiariesData.map((subsidiary, index) => (
            <SubsidiaryCard
              key={index}
              initial={subsidiary.initial}
              name={subsidiary.name}
              description={subsidiary.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default SubsidiariesSection;
