import { useState } from 'react';
import { Search, Car } from 'lucide-react';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import VehicleDetails from './VehicleDetails';

interface Vehicle {
  id: number;
  plate: string;
  owner: string;
  photo?: string;
  model: string;
  chassis: string;
  type: string;
  isWanted: boolean;
}

const mockVehicles: Vehicle[] = [
  { id: 1, plate: '34 HAK 34', owner: 'Mehmet Haseki', photo: '', model: 'Surge', chassis: '#34WVC13840', type: 'Sedan', isWanted: true },
  { id: 2, plate: '06 HUK 06', owner: 'Mehmet Kuş', photo: '', model: 'Fugitive', chassis: '#06WVC13840', type: 'Sedan', isWanted: false },
  { id: 3, plate: '26 ADL 26', owner: 'Mehmet Alev', photo: '', model: 'Dominator', chassis: '#26WVC13840', type: 'Muscle', isWanted: false },
];

export default function VehicleDatabase() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);

  const filteredVehicles = mockVehicles.filter(vehicle =>
    vehicle.plate.toLowerCase().includes(searchQuery.toLowerCase()) ||
    vehicle.chassis.toLowerCase().includes(searchQuery.toLowerCase()) ||
    vehicle.model.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex gap-4 h-full">
      {/* Left Side - Vehicles List */}
      <div className="bg-[var(--police-card-bg)] rounded-2xl p-6 flex flex-col" style={{ width: '365px', height: '676px', boxShadow: '0px 0px 20px -5px var(--police-card-shadow)' }}>
        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="flex items-center gap-2">
            <Car className="w-6 h-6 text-[var(--police-text-primary)]" />
            <h2 className="text-2xl font-extrabold tracking-tight text-[var(--police-text-primary)] font-[Manrope] text-[24px] font-bold">Araç Verileri</h2>
          </div>
        </div>

        {/* Search Bar */}
        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="araç plakası, araç ismi ya da şase numarası..."
            className="pl-10 bg-[var(--police-gray-bg)] border-[var(--police-border)] rounded-lg"
          />
        </div>

        {/* Vehicles List */}
        <div className="flex-1 overflow-y-auto space-y-2 scrollbar-hidden">
          {filteredVehicles.map((vehicle) => (
            <button
              key={vehicle.id}
              onClick={() => setSelectedVehicle(vehicle)}
              className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all hover:bg-gray-100 dark:hover:bg-gray-800 ${
                selectedVehicle?.id === vehicle.id 
                  ? 'bg-gray-100 dark:bg-gray-800 shadow-sm' 
                  : ''
              }`}
            >
              {/* Vehicle Thumbnail */}
              <div className="w-16 h-12 rounded-lg overflow-hidden border-2 border-[var(--police-border)] flex-shrink-0">
                {vehicle.photo ? (
                  <ImageWithFallback src={vehicle.photo} alt={vehicle.plate} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-gray-400 to-gray-500 flex items-center justify-center text-white text-xl">
                    🚗
                  </div>
                )}
              </div>

              <div className="flex-1 text-left min-w-0">
                <p className="font-semibold text-[var(--police-text-primary)] truncate">{vehicle.plate}</p>
                <p className="text-sm text-gray-500 dark:text-gray-400 truncate">{vehicle.chassis}</p>
              </div>

              {vehicle.isWanted && (
                <Badge 
                  className="font-bold px-3 py-1 rounded-[5px]"
                  style={{
                    border: '1px solid #DC2626',
                    background: 'rgba(255, 0, 0, 0.50)',
                    color: 'white',
                    fontSize: '10px'
                  }}
                >
                  ARANIYOR
                </Badge>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Right Side - Vehicle Details */}
      <div className="bg-[var(--police-card-bg)] rounded-2xl p-6 overflow-y-auto overflow-x-hidden [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]" style={{ width: '456px', height: '698px', boxShadow: '0px 0px 20px -5px var(--police-card-shadow)' }}>
        {selectedVehicle ? (
          <VehicleDetails vehicle={selectedVehicle} />
        ) : (
          <div className="flex items-center justify-center h-full">
            <div className="text-center text-[var(--police-text-muted)]">
              <Car className="w-16 h-16 mx-auto mb-4 opacity-20" />
              <p className="text-lg">Bir araç seçin</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
