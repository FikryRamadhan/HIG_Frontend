// src/components/ui/LocationCard.tsx
import React from 'react';

interface LocationCardProps {
  mapImageUrl?: string; // Make mapImageUrl optional
  name: string;
  address: string;
}

const LocationCard: React.FC<LocationCardProps> = ({ mapImageUrl, name, address }) => {
  console.log("LocationCard mapImageUrl:", mapImageUrl);
  const finalMapImageUrl = "../assets/logo.png" // Default placeholder

  return (
    <div className="location-card p-6 bg-black border border-gold rounded-lg shadow-xl">
      <div className="w-full h-64 bg-gray-700 mb-4 flex items-center justify-center text-gray-400 overflow-hidden">
        <img src={finalMapImageUrl} alt={`Map of ${name}`} className="w-full h-full object-cover" />
      </div>
      <h3 className="text-2xl font-semibold mb-2 text-gold"><i className="fas fa-map-marker-alt mr-2"></i> {name}</h3>
      <p className="text-gray-300">{address}</p>
    </div>
  );
};

export default LocationCard;