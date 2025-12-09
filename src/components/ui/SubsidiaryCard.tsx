// src/components/ui/SubsidiaryCard.tsx
import React from 'react';

interface SubsidiaryCardProps {
  initial: string;
  name: string;
  description: string;
}

const SubsidiaryCard: React.FC<SubsidiaryCardProps> = ({ initial, name, description }) => {
  return (
    <div className="subsidiary-card p-6 bg-black border border-gold rounded-lg shadow-xl transition duration-300 transform hover:scale-102">
      <div className="w-16 h-16 bg-gold text-black rounded-full flex items-center justify-center text-2xl font-bold mb-4 mx-auto">{initial}</div>
      <h3 className="text-2xl font-semibold mb-2 text-center text-gold">{name}</h3>
      <p className="text-center text-gray-400">{description}</p>
    </div>
  );
};

export default SubsidiaryCard;
