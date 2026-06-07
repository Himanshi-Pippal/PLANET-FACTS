
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { X } from 'lucide-react';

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

interface PlanetModalProps {
  planet: Planet | null;
  isOpen: boolean;
  onClose: () => void;
}

export const PlanetModal = ({ planet, isOpen, onClose }: PlanetModalProps) => {
  if (!planet) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl bg-gray-900 border-gray-700 text-white">
        <DialogHeader className="flex flex-row items-center justify-between">
          <DialogTitle className="text-3xl font-bold text-white">
            {planet.name}
          </DialogTitle>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="text-gray-400 hover:text-white"
          >
            <X className="h-6 w-6" />
          </Button>
        </DialogHeader>
        
        <div className="flex flex-col lg:flex-row gap-8">
          <div className="lg:w-1/2">
            <div className="relative">
              <img
                src={`https://images.unsplash.com/${planet.image}?w=400&h=400&fit=crop`}
                alt={planet.name}
                className="w-full max-w-sm mx-auto rounded-full"
                style={{
                  filter: `drop-shadow(0 0 30px ${planet.color}60)`,
                }}
              />
              <div 
                className="absolute inset-0 rounded-full opacity-10 animate-pulse max-w-sm mx-auto"
                style={{ backgroundColor: planet.color }}
              />
            </div>
          </div>
          
          <div className="lg:w-1/2">
            <Tabs defaultValue="overview" className="w-full">
              <TabsList className="grid w-full grid-cols-3 bg-gray-800">
                <TabsTrigger value="overview" className="text-white data-[state=active]:bg-blue-600">
                  Overview
                </TabsTrigger>
                <TabsTrigger value="structure" className="text-white data-[state=active]:bg-blue-600">
                  Structure
                </TabsTrigger>
                <TabsTrigger value="geology" className="text-white data-[state=active]:bg-blue-600">
                  Geology
                </TabsTrigger>
              </TabsList>
              
              <TabsContent value="overview" className="space-y-4">
                <p className="text-gray-300 leading-relaxed">
                  {planet.overview}
                </p>
              </TabsContent>
              
              <TabsContent value="structure" className="space-y-4">
                <p className="text-gray-300 leading-relaxed">
                  {planet.structure}
                </p>
              </TabsContent>
              
              <TabsContent value="geology" className="space-y-4">
                <p className="text-gray-300 leading-relaxed">
                  {planet.geology}
                </p>
              </TabsContent>
            </Tabs>
            
            <div className="mt-8 space-y-4">
              <h4 className="text-xl font-semibold text-white mb-4">Planet Facts</h4>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gray-800 p-4 rounded-lg">
                  <p className="text-gray-400 text-sm">Rotation Time</p>
                  <p className="text-white font-semibold">{planet.rotation}</p>
                </div>
                <div className="bg-gray-800 p-4 rounded-lg">
                  <p className="text-gray-400 text-sm">Revolution Time</p>
                  <p className="text-white font-semibold">{planet.revolution}</p>
                </div>
                <div className="bg-gray-800 p-4 rounded-lg">
                  <p className="text-gray-400 text-sm">Radius</p>
                  <p className="text-white font-semibold">{planet.radius}</p>
                </div>
                <div className="bg-gray-800 p-4 rounded-lg">
                  <p className="text-gray-400 text-sm">Average Temp</p>
                  <p className="text-white font-semibold">{planet.temperature}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
