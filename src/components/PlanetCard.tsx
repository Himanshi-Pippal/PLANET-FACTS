
import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';

interface Planet {
  id: string;
  name: string;
  image: string;
  overview: string;
  rotation: string;
  revolution: string;
  radius: string;
  temperature: string;
  structure: string;
  geology: string;
  color: string;
}

interface PlanetCardProps {
  planet: Planet;
  onSelect: (planet: Planet) => void;
}

export const PlanetCard = ({ planet, onSelect }: PlanetCardProps) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <Card 
      className="bg-gray-900/30 border-gray-700/50 hover:border-gray-500/50 transition-all duration-500 cursor-pointer group overflow-hidden backdrop-blur-sm hover:bg-gray-800/30"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => onSelect(planet)}
    >
      <CardContent className="p-8">
        <div className="relative mb-8">
          <div className="w-40 h-40 mx-auto relative">
            <img 
              src={planet.image}
              alt={planet.name}
              className={`w-full h-full object-cover rounded-full transition-all duration-700 ${
                isHovered ? 'scale-110 brightness-110' : 'scale-100'
              }`}
              style={{
                filter: `drop-shadow(0 0 ${isHovered ? '30px' : '20px'} ${planet.color}60)`,
              }}
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.src = `https://via.placeholder.com/400x400/1a1a1a/ffffff?text=${planet.name}`;
              }}
            />
            <div 
              className={`absolute inset-0 rounded-full transition-opacity duration-700 ${
                isHovered ? 'opacity-30' : 'opacity-20'
              } animate-pulse`}
              style={{ backgroundColor: planet.color }}
            />
          </div>
        </div>
        
        <div className="text-center">
          <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-blue-300 transition-colors duration-300 tracking-wide">
            {planet.name.toUpperCase()}
          </h3>
          <p className="text-gray-400 text-sm mb-6 line-clamp-3 leading-relaxed">
            {planet.overview}
          </p>
          
          <div className="flex flex-col gap-2">
            <div className="flex justify-between items-center py-2 border-b border-gray-700/50">
              <span className="text-gray-500 text-xs uppercase tracking-wide">Radius</span>
              <span className="text-white text-sm font-medium">{planet.radius}</span>
            </div>
            <div className="flex justify-between items-center py-2">
              <span className="text-gray-500 text-xs uppercase tracking-wide">Temperature</span>
              <span className="text-white text-sm font-medium">{planet.temperature}</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
