// src/features/landing/components/LocationsSection.tsx
import React from 'react';
import LocationCard from '../../../components/ui/LocationCard';

const locationsData = [
  {
    mapImageUrl: 'https://via.placeholder.com/600x400?text=Jakarta+Office+Map', // Placeholder image URL
    name: 'Jakarta Selatan Office',
    address: 'Jl. Ciputat Raya No. 8, DKI Jakarta 123210',
  },
  {
    mapImageUrl: 'https://via.placeholder.com/600x400?text=Tangerang+Office+Map', // Placeholder image URL
    name: 'Tangerang Selatan Office',
    address: 'Jl. Pahlawan No. 45, Kav. 10, Rempoa, Ciputat Timur, Banten 15412',
  },
];

const LocationsSection: React.FC = () => {
  return (
    <section id="locations" className="py-20 md:py-32 bg-gray-900 text-white">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold mb-16 text-center text-gold">Our Offices</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {locationsData.map((location, index) => (
            <LocationCard
              key={index}
              mapImageUrl={location.mapImageUrl}
              name={location.name}
              address={location.address}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default LocationsSection;