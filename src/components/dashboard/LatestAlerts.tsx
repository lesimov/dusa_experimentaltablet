import { Flag, RefreshCw, Navigation } from 'lucide-react';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { toast } from 'sonner';

interface Alert {
  id: number;
  message: string;
  codeName: string;
  code?: string;
  icon?: string;
  priority: number;
  coords?: string;
  street?: string;
  heading?: string;
  vehicle?: {
    name?: string;
    plate?: string;
    color?: string;
    class?: string;
    doors?: string;
  };
  suspect?: {
    gender?: string;
    description?: string;
  };
  assignedTeam?: string;
  jobs: string[];
}

const mockAlerts: Alert[] = [
  {
    id: 1,
    message: 'Kuyumcu Soygunu',
    codeName: 'jewelryRobbery',
    code: '#12',
    icon: 'fas fa-car-burst',
    priority: 2,
    coords: '123.45, 678.90',
    street: 'Adalet Mah.',
    heading: '180',
    assignedTeam: 'Beta Takımı Yolda',
    jobs: ['leo']
  },
  {
    id: 2,
    message: 'Araç Gaspı',
    codeName: 'carjacking',
    code: '#12',
    icon: 'fas fa-car',
    priority: 2,
    coords: '234.56, 789.01',
    street: 'Adalet Mah.',
    heading: '90',
    vehicle: {
      name: 'Jaguar Race',
      plate: '#26BP236',
      color: 'Kırmızı',
      class: 'Sedan'
    },
    suspect: {
      gender: 'Erkek',
      description: '1.70 boylarında siyah sweatli erkek Jaguar Race model aracı gasp etti.'
    },
    assignedTeam: 'Alfa Takımı İlgileniyor',
    jobs: ['leo']
  },
  {
    id: 3,
    message: 'Silahlı Soygun',
    codeName: 'armedRobbery',
    code: '#10',
    icon: 'fas fa-gun',
    priority: 1,
    coords: '345.67, 890.12',
    street: 'Merkez Cad.',
    heading: '270',
    suspect: {
      gender: 'Erkek',
      description: 'Silahlı şahıs market soygunu gerçekleştirdi.'
    },
    assignedTeam: 'Gama Takımı Müdahale Ediyor',
    jobs: ['leo']
  }
];

export default function LatestAlerts() {
  const handleGPS = (alert: Alert) => {
    toast.success(`GPS ${alert.street} olarak ayarlandı`);
  };

  const handleDispatch = () => {
    toast.info('Dispatch açılıyor...');
  };

  const handleRefresh = () => {
    toast.success('İhbarlar yenilendi');
  };

  return (
    <div className="bg-[var(--police-card-bg)] rounded-2xl p-4 flex flex-col pb-4" style={{ width: '413px', height: '260px', boxShadow: '0px 0px 20px -5px var(--police-card-shadow)' }}>
      {/* Header */}
      <div className="flex items-center justify-between mb-4 flex-shrink-0">
        <div className="flex items-center gap-2">
          <Flag className="w-6 h-6 rotate-[75deg]" />
          <h2 className="text-xl font-extrabold tracking-tight">Son İhbarlar</h2>
        </div>

        <div className="flex gap-2">
          <Button
            onClick={handleRefresh}
            size="icon"
            variant="outline"
            className="w-7 h-7 rounded-full border-gray-200 shadow-sm"
          >
            <RefreshCw className="w-3 h-3 text-gray-500" />
          </Button>
          <Button
            onClick={handleDispatch}
            size="sm"
            variant="outline"
            className="gap-1 rounded-md h-7"
            style={{
              borderColor: 'var(--police-green-dark)',
              color: 'var(--police-green-dark)'
            }}
          >
            <Flag className="w-3 h-3" />
            <span className="text-xs font-semibold">Dispatch</span>
          </Button>
        </div>
      </div>

      {/* Alerts */}
      <div className="space-y-3 flex-1 overflow-y-auto overflow-x-hidden min-h-0 scrollbar-hidden">
        {mockAlerts.map((alert) => (
          <div key={alert.id} className="relative">
            {/* Team Assignment Header */}
            {alert.assignedTeam && (
              <div className="absolute -top-3 left-20 right-0 z-10">
                <div className="bg-blue-600 text-white text-center text-[8px] font-extrabold py-1 px-3 rounded-t-lg inline-block">
                  {alert.assignedTeam}
                </div>
                {/* Arrow indicators */}
                <div className="absolute -left-2 top-0 w-0 h-0 border-t-[12px] border-t-blue-600 border-l-[8px] border-l-transparent" />
                <div className="absolute -right-2 top-0 w-0 h-0 border-t-[12px] border-t-blue-600 border-r-[8px] border-r-transparent" />
              </div>
            )}

            {/* Alert Card */}
            <div className="border border-blue-600 rounded-lg p-2 bg-white">
              <div className="flex gap-2">
                {/* Map Thumbnail */}
                <div className="relative w-[70px] h-[70px] flex-shrink-0 bg-gray-200 rounded-md border border-blue-600 overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-100 to-blue-200" />
                  <div className="absolute bottom-0 left-0 right-0 bg-blue-600 text-white text-center">
                    <p className="text-[8px] font-extrabold py-0.5">{alert.street}</p>
                  </div>
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                    <Navigation className="w-6 h-6 text-red-600 fill-red-600" />
                  </div>
                </div>

                {/* Alert Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between mb-1">
                    <h3 className="font-extrabold text-base tracking-tight">{alert.message}</h3>
                    <div className="flex gap-1">
                      <span className="text-xs font-extrabold">Kod:</span>
                      <Badge variant="destructive" className="text-xs h-4 px-1">
                        {alert.code}
                      </Badge>
                    </div>
                  </div>

                  {alert.suspect?.description && (
                    <p className="text-[8px] leading-tight text-gray-700 mb-2">
                      {alert.suspect.description}
                    </p>
                  )}

                  {/* Vehicle Info Badges */}
                  <div className="flex flex-wrap gap-1 mb-2">
                    {alert.vehicle?.name && (
                      <Badge variant="outline" className="text-xs h-4 border-red-500 text-red-500">
                        {alert.vehicle.name}
                      </Badge>
                    )}
                    {alert.vehicle?.color && (
                      <Badge className="text-xs h-4 bg-red-500/50 text-red-700 border-red-500">
                        {alert.vehicle.color}
                      </Badge>
                    )}
                    {alert.vehicle?.class && (
                      <Badge variant="secondary" className="text-xs h-4">
                        {alert.vehicle.class}
                      </Badge>
                    )}
                    {alert.vehicle?.plate && (
                      <Badge variant="secondary" className="text-xs h-4">
                        {alert.vehicle.plate}
                      </Badge>
                    )}
                  </div>

                  {/* GPS Button */}
                  <Button
                    onClick={() => handleGPS(alert)}
                    size="sm"
                    variant="outline"
                    className="h-4 px-2 gap-1 border-blue-500 text-blue-500 bg-blue-500/10 hover:bg-blue-500/20 rounded-full"
                  >
                    <Navigation className="w-2 h-2 fill-blue-500" />
                    <span className="text-[10px] font-bold">GPS'e Ayarla</span>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}