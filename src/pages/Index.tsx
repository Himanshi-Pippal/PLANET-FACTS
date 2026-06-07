
import { useState } from 'react';
import { Button } from '@/components/ui/button';
// Planet images - overview, structure, geology
import earthOverview from '@/assets/earth-overview.png';
import earthStructure from '@/assets/earth-structure.png';
import earthGeology from '@/assets/earth-geology.png';
import mercuryOverview from '@/assets/mercury-overview.png';
import mercuryStructure from '@/assets/mercury-structure.png';
import mercuryGeology from '@/assets/mercury-geology.png';
import venusOverview from '@/assets/venus-overview.png';
import venusStructure from '@/assets/venus-structure.png';
import venusGeology from '@/assets/venus-geology.png';
import marsOverview from '@/assets/mars-overview.png';
import marsStructure from '@/assets/mars-structure.png';
import marsGeology from '@/assets/mars-geology.png';
import jupiterOverview from '@/assets/jupiter-overview.png';
import jupiterStructure from '@/assets/jupiter-structure.png';
import jupiterGeology from '@/assets/jupiter-geology.png';
import saturnOverview from '@/assets/saturn-overview.png';
import saturnStructure from '@/assets/saturn-structure.png';
import saturnGeology from '@/assets/saturn-geology.png';
import uranusOverview from '@/assets/uranus-overview.png';
import uranusStructure from '@/assets/uranus-structure.png';
import uranusGeology from '@/assets/uranus-geology.png';
import neptuneOverview from '@/assets/neptune-overview.png';
import neptuneStructure from '@/assets/neptune-structure.png';
import neptuneGeology from '@/assets/neptune-geology.png';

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

const planets: Planet[] = [
  {
    id: 'mercury',
    name: 'Mercury',
    image: 'https://upload.wikimedia.org/wikipedia/commons/4/4a/Mercury_in_true_color.jpg',
    overview: 'Mercury is the smallest planet in our solar system and closest to the Sun. It is only slightly larger than Earth\'s Moon. It is the smallest planet in our solar system and the closest to the Sun. Mercury is only slightly larger than Earth\'s Moon.',
    rotation: '58.6 Days',
    revolution: '87.97 Days',
    radius: '2,439.7 KM',
    temperature: '167°C',
    structure: 'Mercury appears to have a solid silicate crust and mantle overlying a solid, iron sulfide outer core layer, a deeper liquid core layer, and a solid inner core. The planet\'s density is the second highest in the Solar System.',
    geology: 'Mercury\'s surface is similar to our Moon\'s, with many impact craters due to meteorite and comet collisions. Over billions of years, Mercury has been struck by numerous asteroids and comets.',
    color: '#419EBB'
  },
  {
    id: 'venus',
    name: 'Venus',
    image: 'https://upload.wikimedia.org/wikipedia/commons/0/08/Venus_from_Mariner_10.jpg',
    overview: 'Venus is the second planet from the Sun. It is named after the Roman goddess of love and beauty. As the brightest natural object in Earth\'s night sky after the Moon, Venus can cast shadows and can be, on rare occasions, visible to the naked eye in broad daylight.',
    rotation: '243 Days',
    revolution: '224.7 Days',
    radius: '6,051.8 KM',
    temperature: '464°C',
    structure: 'The similarity in size and density between Venus and Earth suggests they share a similar internal structure: a core, mantle, and crust. Like that of Earth, Venusian core is most likely at least partially liquid because the two planets have been cooling at about the same rate.',
    geology: 'Much of the Venusian surface appears to have been shaped by volcanic activity. Venus has several times as many volcanoes as Earth, and it has 167 large volcanoes that are over 100 km (60 mi) across.',
    color: '#FFC649'
  },
  {
    id: 'earth',
    name: 'Earth',
    image: 'https://upload.wikimedia.org/wikipedia/commons/9/97/The_Earth_seen_from_Apollo_17.jpg',
    overview: 'Third planet from the Sun and the only known planet to harbor life. About 29.2% of Earth\'s surface is land with remaining 70.8% is covered with water. Earth\'s distance from the Sun, physical properties and geological history have allowed life to evolve and thrive.',
    rotation: '23.9 Hours',
    revolution: '365.26 Days',
    radius: '6,371 KM',
    temperature: '16°C',
    structure: 'Earth\'s interior, like that of the other terrestrial planets, is divided into layers by their chemical or physical (rheological) properties. The outer layer is a chemically distinct silicate solid crust, which is underlain by a highly viscous solid mantle.',
    geology: 'The total surface area of Earth is about 510 million km2. The continental crust consists of lower density material such as the igneous rocks granite and andesite. Less common is basalt, a denser volcanic rock that is the primary constituent of the ocean floors.',
    color: '#6D2ED5'
  },
  {
    id: 'mars',
    name: 'Mars',
    image: 'https://upload.wikimedia.org/wikipedia/commons/0/02/OSIRIS_Mars_true_color.jpg',
    overview: 'Mars is the fourth planet from the Sun and the second-smallest planet in the Solar System, being larger than only Mercury. In English, Mars carries the name of the Roman god of war and is often referred to as the "Red Planet".',
    rotation: '24.6 Hours',
    revolution: '1.9 Years',
    radius: '3,389.5 KM',
    temperature: '-65°C',
    structure: 'Like Earth, Mars has differentiated into a dense metallic core overlaid by less dense materials. Scientists initially determined that the core is at least partially liquid. Current models of its interior imply a core consisting primarily of iron and nickel with about 16–17% sulfur.',
    geology: 'Mars is a terrestrial planet whose surface consists of minerals containing silicon and oxygen, metals, and other elements that typically make up rock. The surface is primarily composed of tholeiitic basalt, although parts are more silica-rich than typical basalt.',
    color: '#D14C32'
  },
  {
    id: 'jupiter',
    name: 'Jupiter',
    image: 'https://upload.wikimedia.org/wikipedia/commons/2/2b/Jupiter_and_its_shrunken_Great_Red_Spot.jpg',
    overview: 'Jupiter is the fifth planet from the Sun and the largest in the Solar System. It is a gas giant with a mass two and a half times that of all the other planets in the Solar System combined, but less than one-thousandth the mass of the Sun.',
    rotation: '9.9 Hours',
    revolution: '11.8 Years',
    radius: '69,911 KM',
    temperature: '-110°C',
    structure: 'When the Juno arrived at Jupiter, its gravity measurements revealed that Jupiter\'s core was not solid but appeared to be partially dissolved. Jupiter\'s core is a dense mixture of elements – a surrounding layer of liquid metallic hydrogen with some helium.',
    geology: 'The best known feature of Jupiter is the Great Red Spot, a persistent anticyclonic storm located 22° south of the equator. It is known to have existed since at least 1831, and possibly since 1665.',
    color: '#D83A34'
  },
  {
    id: 'saturn',
    name: 'Saturn',
    image: 'https://upload.wikimedia.org/wikipedia/commons/c/c7/Saturn_during_Equinox.jpg',
    overview: 'Saturn is the sixth planet from the Sun and the second-largest in the Solar System, after Jupiter. It is a gas giant with an average radius of about nine and a half times that of Earth. It only has one-eighth the average density of Earth.',
    rotation: '10.8 Hours',
    revolution: '29.4 Years',
    radius: '58,232 KM',
    temperature: '-140°C',
    structure: 'Despite consisting mostly of hydrogen and helium, most of Saturn\'s mass is not in the gas phase, because hydrogen becomes a non-ideal liquid when the density exceeds 0.01 g/cm3, which is reached at a radius containing 99.9% of Saturn\'s mass.',
    geology: 'The outer atmosphere of Saturn contains 96.3% molecular hydrogen and 3.25% helium by volume. The planet\'s most famous feature is its prominent ring system, which is composed mostly of ice particles with a smaller amount of rocky debris and dust.',
    color: '#CD5120'
  },
  {
    id: 'uranus',
    name: 'Uranus',
    image: 'https://upload.wikimedia.org/wikipedia/commons/3/3d/Uranus2.jpg',
    overview: 'Uranus is the seventh planet from the Sun. Its name is a reference to the Greek god of the sky, Uranus according to Greek mythology, was the great-grandfather of Ares. It has the third-largest planetary radius and fourth-largest planetary mass in the Solar System.',
    rotation: '17.2 Hours',
    revolution: '84 Years',
    radius: '25,362 KM',
    temperature: '-195°C',
    structure: 'The standard model of Uranus\'s structure is that it consists of three layers: a rocky (silicate/iron–nickel) core in the centre, an icy mantle in the middle and an outer gaseous hydrogen/helium envelope. The core is relatively small, with a mass of only 0.55 Earth masses.',
    geology: 'The composition of Uranus\'s atmosphere is different from its bulk, consisting mainly of molecular hydrogen and helium. The helium molar fraction, i.e. the number of helium atoms per molecule of gas, is 0.15±0.03 in the upper troposphere.',
    color: '#4FD0E7'
  },
  {
    id: 'neptune',
    name: 'Neptune',
    image: 'https://upload.wikimedia.org/wikipedia/commons/6/63/Neptune_-_Voyager_2_%2829347980845%29_flatten_crop.jpg',
    overview: 'Neptune is the eighth and outermost-known Solar Planet from the Sun. In the Solar System, it is the fourth-largest planet by diameter, the third-most-massive planet, and the densest giant planet. It is 17 times the mass of Earth, slightly more massive than its near-twin Uranus.',
    rotation: '16.1 Hours',
    revolution: '164.8 Years',
    radius: '24,622 KM',
    temperature: '-200°C',
    structure: 'Neptune\'s internal structure resembles that of Uranus. Its atmosphere forms about 5% to 10% of its mass and extends perhaps 10% to 20% of the way towards the core. Increasing concentrations of methane, ammonia and water are found in the lower regions.',
    geology: 'Neptune\'s atmosphere is 80% hydrogen and 19% helium. A trace amount of methane is also present. Prominent absorption bands of methane exist at wavelengths above 600 nm, in the red and infrared portion of the spectrum.',
    color: '#4FD0E7'
  }
];

type TabType = 'overview' | 'structure' | 'geology';

const Index = () => { // Main component
  const [selectedPlanet, setSelectedPlanet] = useState<Planet>(planets[0]);
  const [activeTab, setActiveTab] = useState<TabType>('overview');

  const getTabContent = () => {
    switch (activeTab) {
      case 'overview':
        return selectedPlanet.overview;
      case 'structure':
        return selectedPlanet.structure;
      case 'geology':
        return selectedPlanet.geology;
      default:
        return selectedPlanet.overview;
    }
  };

  const getPlanetImage = () => {
    const baseImageMap: Record<string, { overview: string; structure: string; geology: string }> = {
      mercury: {
        overview: mercuryOverview,
        structure: mercuryStructure,
        geology: mercuryGeology
      },
      venus: {
        overview: venusOverview,
        structure: venusStructure,
        geology: venusGeology
      },
      earth: {
        overview: earthOverview,
        structure: earthStructure,
        geology: earthGeology
      },
      mars: {
        overview: marsOverview,
        structure: marsStructure,
        geology: marsGeology
      },
      jupiter: {
        overview: jupiterOverview,
        structure: jupiterStructure,
        geology: jupiterGeology
      },
      saturn: {
        overview: saturnOverview,
        structure: saturnStructure,
        geology: saturnGeology
      },
      uranus: {
        overview: uranusOverview,
        structure: uranusStructure,
        geology: uranusGeology
      },
      neptune: {
        overview: neptuneOverview,
        structure: neptuneStructure,
        geology: neptuneGeology
      }
    };

    return baseImageMap[selectedPlanet.id]?.[activeTab] || selectedPlanet.image;
  };

  return (
    <div className="min-h-screen bg-[#070724] text-white relative overflow-hidden">
      {/* Stars Background */}
      <div 
        className="absolute inset-0 opacity-50"
        style={{
          backgroundImage: `
            radial-gradient(2px 2px at 20px 30px, #eee, transparent),
            radial-gradient(2px 2px at 40px 70px, rgba(255,255,255,0.8), transparent),
            radial-gradient(1px 1px at 90px 40px, #fff, transparent),
            radial-gradient(1px 1px at 130px 80px, rgba(255,255,255,0.6), transparent),
            radial-gradient(2px 2px at 160px 30px, #ddd, transparent)
          `,
          backgroundRepeat: 'repeat',
          backgroundSize: '200px 100px'
        }}
      />

      {/* Navigation Header */}
      <header className="border-b border-gray-700/30 relative z-10">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between py-6">
            <h1 className="text-2xl font-light tracking-[-1px] text-white">
              THE PLANETS
            </h1>
            <nav className="hidden md:flex space-x-8">
              {planets.map((planet) => (
                <button
                  key={planet.id}
                  onClick={() => {
                    setSelectedPlanet(planet);
                    setActiveTab('overview');
                  }}
                  className={`text-xs font-bold tracking-[1px] uppercase hover:text-white transition-colors relative py-2 ${
                    selectedPlanet.id === planet.id ? 'text-white' : 'text-gray-400'
                  }`}
                  style={selectedPlanet.id === planet.id ? {
                    borderTop: `3px solid ${planet.color}`
                  } : {}}
                >
                  {planet.name}
                </button>
              ))}
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-16 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start min-h-[500px]">
          {/* Planet Image */}
          <div className="flex justify-center items-center">
            <div className="relative">
              <img
                src={getPlanetImage()}
                alt={selectedPlanet.name}
                className="w-[400px] h-[400px] object-cover rounded-full"
                style={{
                  filter: `drop-shadow(0 0 40px ${selectedPlanet.color}40)`,
                }}
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = `https://via.placeholder.com/400x400/${selectedPlanet.color.slice(1)}/ffffff?text=${selectedPlanet.name}`;
                }}
              />
            </div>
          </div>

          {/* Planet Info */}
          <div className="space-y-8">
            <div>
              <h2 className="text-7xl font-light mb-6 tracking-[-2px] text-white">
                {selectedPlanet.name.toUpperCase()}
              </h2>
              <p className="text-gray-300 leading-relaxed mb-8 text-sm max-w-md">
                {getTabContent()}
              </p>
              <p className="text-xs text-gray-500 mb-8">
                Source: <a href="#" className="text-gray-400 underline">Wikipedia</a>
              </p>
            </div>

            {/* Tabs */}
            <div className="space-y-4 max-w-md">
              <button
                onClick={() => setActiveTab('overview')}
                className={`w-full text-left p-4 border transition-colors text-xs font-bold tracking-[2px] uppercase ${
                  activeTab === 'overview'
                    ? 'text-white'
                    : 'border-gray-700/50 text-gray-300 hover:bg-gray-800/30'
                }`}
                style={activeTab === 'overview' ? {
                  backgroundColor: selectedPlanet.color,
                  borderColor: selectedPlanet.color
                } : {}}
              >
                <span className="text-gray-500 mr-4">01</span>
                Overview
              </button>
              <button
                onClick={() => setActiveTab('structure')}
                className={`w-full text-left p-4 border transition-colors text-xs font-bold tracking-[2px] uppercase ${
                  activeTab === 'structure'
                    ? 'text-white'
                    : 'border-gray-700/50 text-gray-300 hover:bg-gray-800/30'
                }`}
                style={activeTab === 'structure' ? {
                  backgroundColor: selectedPlanet.color,
                  borderColor: selectedPlanet.color
                } : {}}
              >
                <span className="text-gray-500 mr-4">02</span>
                Internal Structure
              </button>
              <button
                onClick={() => setActiveTab('geology')}
                className={`w-full text-left p-4 border transition-colors text-xs font-bold tracking-[2px] uppercase ${
                  activeTab === 'geology'
                    ? 'text-white'
                    : 'border-gray-700/50 text-gray-300 hover:bg-gray-800/30'
                }`}
                style={activeTab === 'geology' ? {
                  backgroundColor: selectedPlanet.color,
                  borderColor: selectedPlanet.color
                } : {}}
              >
                <span className="text-gray-500 mr-4">03</span>
                Surface Geology
              </button>
            </div>
          </div>
        </div>

        {/* Planet Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-16">
          <div className="border border-gray-700/50 p-6">
            <h3 className="text-xs text-gray-500 tracking-[1px] uppercase mb-2">
              Rotation Time
            </h3>
            <p className="text-2xl font-light tracking-[-1px] text-white">
              {selectedPlanet.rotation}
            </p>
          </div>
          <div className="border border-gray-700/50 p-6">
            <h3 className="text-xs text-gray-500 tracking-[1px] uppercase mb-2">
              Revolution Time
            </h3>
            <p className="text-2xl font-light tracking-[-1px] text-white">
              {selectedPlanet.revolution}
            </p>
          </div>
          <div className="border border-gray-700/50 p-6">
            <h3 className="text-xs text-gray-500 tracking-[1px] uppercase mb-2">
              Radius
            </h3>
            <p className="text-2xl font-light tracking-[-1px] text-white">
              {selectedPlanet.radius}
            </p>
          </div>
          <div className="border border-gray-700/50 p-6">
            <h3 className="text-xs text-gray-500 tracking-[1px] uppercase mb-2">
              Average Temp.
            </h3>
            <p className="text-2xl font-light tracking-[-1px] text-white">
              {selectedPlanet.temperature}
            </p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Index;
