import { useState } from 'react';
import { Plus } from 'lucide-react';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogClose } from '../ui/dialog';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import AlertCard from '../ui/AlertCard';
import NoteCard from '../ui/NoteCard';

interface VehicleDetailsProps {
  vehicle: {
    id: number;
    plate: string;
    owner: string;
    photo?: string;
    model: string;
    chassis: string;
    type: string;
    isWanted: boolean;
  };
}

export default function VehicleDetails({ vehicle }: VehicleDetailsProps) {
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  return (
    <div className="flex flex-col gap-4 h-full pb-6">
      {/* Top Section - Photo and Basic Info */}
      <div className="flex gap-3 w-full max-w-full" style={{ height: '137px' }}>
        {/* Vehicle Photo */}
        <div className="flex-shrink-0">
          <div className="rounded-xl overflow-hidden border-2 border-[var(--police-border)]" style={{ width: '129px', height: '120px' }}>
            {vehicle.photo ? (
              <ImageWithFallback src={vehicle.photo} alt={vehicle.plate} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-gray-400 to-gray-500 flex items-center justify-center text-white text-4xl font-bold">
                🚗
              </div>
            )}
          </div>
        </div>

        {/* Basic Info Grid */}
        <div className="flex-1 grid grid-cols-10 gap-x-[7px] gap-y-2 auto-rows-min min-w-0">
          {/* Row 1: Owner (60%) and Plate (40%) */}
          <div className="relative col-span-6 min-w-0">
            <fieldset className="border border-[#A5A5A5] rounded-[8px] px-3 bg-white dark:bg-gray-800 flex items-center h-[37.5px]">
              <legend className="px-1 text-[8px] font-bold text-[#A5A5A5]">Araç Sahibi</legend>
              <p className="text-sm font-extrabold text-[var(--police-text-primary)] leading-none truncate">{vehicle.owner}</p>
            </fieldset>
          </div>

          <div className="relative col-span-4 min-w-0">
            <fieldset className="border border-[#A5A5A5] rounded-[8px] px-2 bg-white dark:bg-gray-800 flex items-center justify-center h-[37.5px]">
              <legend className="px-1 text-[8px] font-bold text-[#A5A5A5]">Plaka</legend>
              <p className="text-[12px] font-extrabold text-[var(--police-text-primary)] leading-none">{vehicle.plate}</p>
            </fieldset>
          </div>

          {/* Row 2: Model (30%) and Chassis (70%) */}
          <div className="relative col-span-3 min-w-0">
            <fieldset className="border border-[#A5A5A5] rounded-[8px] px-3 bg-white dark:bg-gray-800 flex items-center h-[37.5px]">
              <legend className="px-1 text-[8px] font-bold text-[#A5A5A5]">Model</legend>
              <p className="text-sm font-extrabold text-[var(--police-text-primary)] leading-none truncate">{vehicle.model}</p>
            </fieldset>
          </div>

          <div className="relative col-span-7 min-w-0">
            <fieldset className="border border-[#A5A5A5] rounded-[8px] px-3 bg-white dark:bg-gray-800 flex items-center h-[37.5px]">
              <legend className="px-1 text-[8px] font-bold text-[#A5A5A5]">Şasi Numarası</legend>
              <div className="flex items-center gap-2 w-full">
                <p className="text-[13px] font-extrabold text-[var(--police-text-primary)] leading-none truncate">{vehicle.chassis}</p>
                <button
                  onClick={(e) => {
                    navigator.clipboard.writeText(vehicle.chassis);
                    const btn = e.currentTarget;
                    btn.classList.add('animate-copy-success');
                    setTimeout(() => btn.classList.remove('animate-copy-success'), 300);
                  }}
                  className="flex-shrink-0 transition-all duration-150 hover:scale-110 active:scale-95"
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-[#A5A5A5] hover:text-[var(--police-text-primary)] transition-colors"
                  >
                    <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
                    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
                  </svg>
                </button>
              </div>
            </fieldset>
          </div>

          {/* Row 3: Type (30%) and Wanted Badge (70%) */}
          <div className="relative col-span-3 min-w-0">
            <fieldset className="border border-[#A5A5A5] rounded-[8px] px-3 bg-white dark:bg-gray-800 flex items-center h-[37.5px]">
              <legend className="px-1 text-[8px] font-bold text-[#A5A5A5]">Tip</legend>
              <p className="text-sm font-extrabold text-[var(--police-text-primary)] leading-none">{vehicle.type}</p>
            </fieldset>
          </div>

          {/* Wanted Badge */}
          {vehicle.isWanted && (
            <div className="relative col-span-7 min-w-0">
              <div 
                className="flex items-center justify-center border border-[#F00] rounded-[8px] shadow-md h-[37.5px] w-full"
                style={{ 
                  background: 'rgba(255, 0, 0, 0.50)'
                }}
              >
                <p className="text-sm font-extrabold text-white leading-none">
                  ARANIYOR
                </p>
              </div>
            </div>
          )}
        </div>
        <style jsx>{`
          @keyframes copy-success {
            0%, 100% { transform: scale(1); opacity: 1; }
            50% { transform: scale(1.3); opacity: 0.7; }
          }
          .animate-copy-success {
            animation: copy-success 0.3s ease-in-out;
          }
        `}</style>
      </div>

      {/* Bottom Info Section */}
      <div className="space-y-3 w-full max-w-full">
        {/* Reports Section */}
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <h3 className="font-bold text-[var(--police-text-primary)] text-lg whitespace-nowrap text-[16px]">Raporlar</h3>
            <div className="h-[2px] bg-black flex-1"></div>
          </div>
          <div className="flex items-start gap-3">
            {/* Report Card - iOS Style */}
            <button
              onClick={() => setIsDialogOpen(true)}
              className="bg-white dark:bg-gray-800 rounded-[16px] shadow-lg overflow-hidden flex-shrink-0 flex flex-col relative hover:shadow-xl transition-shadow cursor-pointer"
              style={{ width: '129px', height: '100px' }}
            >
              {/* Badges - Positioned absolutely at top */}
              <div className="absolute top-2 left-2 right-2 flex items-center justify-between gap-1 z-10">
                <div className="bg-[#FFD700] text-black text-[8px] font-bold px-2 py-1 rounded-full flex items-center gap-1 whitespace-nowrap">
                  <span>📌</span>
                  <span>Başa Sabitlendi</span>
                </div>
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    // Handle delete
                  }}
                  className="bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center flex-shrink-0 hover:bg-red-600 transition-colors"
                >
                  <svg width="12" height="12" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M1 3H13M11.5 3V12C11.5 12.55 11.05 13 10.5 13H3.5C2.95 13 2.5 12.55 2.5 12V3M4.5 3V2C4.5 1.45 4.95 1 5.5 1H8.5C9.05 1 9.5 1.45 9.5 2V3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
              </div>

              {/* Content Area */}
              <div className="flex-1 flex flex-col justify-center px-3 pt-10 pb-2">
                {/* Report Title */}
                <h4 className="font-extrabold text-[14px] mb-2 text-left text-[var(--police-text-primary)] leading-tight">
                  Dikkat Edilmeli
                </h4>
                
                {/* Report Content */}
                <p className="text-[11px] text-left text-gray-700 dark:text-gray-300 leading-snug overflow-hidden" style={{ 
                  display: '-webkit-box',
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: 'vertical'
                }}>
                  Yüksek hızlı mmnfmfg araç
                </p>
              </div>
              
              {/* Report Footer with Date */}
              <div className="border-t border-gray-200 dark:border-gray-700 px-3 py-1.5 bg-transparent flex-shrink-0">
                <p className="text-[10px] text-gray-500 dark:text-gray-400 text-left font-semibold">01.01.0000</p>
              </div>
            </button>

            {/* Add Button */}
            <Button
              variant="outline"
              size="sm"
              className="p-0 rounded-[16px] bg-[#F5F5F5] dark:bg-gray-700 border-0 flex-shrink-0 hover:bg-[#E5E5E5] dark:hover:bg-gray-600 transition-colors"
              style={{ width: '32px', height: '32px' }}
            >
              <Plus className="w-8 h-8 text-[#A5A5A5]" />
            </Button>
          </div>
        </div>

        {/* Vehicle Photos Section */}
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <h3 className="font-bold text-[var(--police-text-primary)] text-lg whitespace-nowrap">Araç Fotoğrafları</h3>
            <div className="h-[2px] bg-black flex-1"></div>
          </div>
          <div className="flex items-center gap-2">
            {/* Photo Placeholder */}
            <div className="w-[60px] h-[60px] bg-[#F5F5F5] dark:bg-gray-700 rounded-lg flex items-center justify-center relative overflow-hidden border-2 border-dashed border-gray-300 dark:border-gray-600">
              <button className="bg-red-500 text-white rounded-full w-4 h-4 flex items-center justify-center absolute top-1 right-1 z-10">
                <svg width="10" height="10" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M1 3H13M11.5 3V12C11.5 12.55 11.05 13 10.5 13H3.5C2.95 13 2.5 12.55 2.5 12V3M4.5 3V2C4.5 1.45 4.95 1 5.5 1H8.5C9.05 1 9.5 1.45 9.5 2V3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-gray-400">
                <rect x="3" y="3" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="2"/>
                <circle cx="8.5" cy="8.5" r="1.5" fill="currentColor"/>
                <path d="M21 15L16 10L5 21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <Button
              variant="outline"
              size="sm"
              className="w-8 h-8 p-0 rounded-md bg-[#D9D9D9] border-0"
            >
              <Plus className="w-4 h-4 text-[#A5A5A5]" />
            </Button>
          </div>
        </div>

        {/* Traffic Violations Section */}
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <h3 className="font-bold text-[var(--police-text-primary)] text-lg whitespace-nowrap">Suç ve Ceza Geçmişi</h3>
            <div className="h-[2px] bg-black flex-1"></div>
          </div>
          <div className="flex items-center gap-2">
            <Badge className="bg-[#DC2626] hover:bg-[#c41e1e] text-white px-3 py-1.5 rounded-md font-semibold flex items-center gap-2">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span>Trafik İhlali</span>
            </Badge>
            <Button
              variant="outline"
              size="sm"
              className="w-8 h-8 p-0 rounded-md bg-[#D9D9D9] border-0"
            >
              <Plus className="w-4 h-4 text-[#A5A5A5]" />
            </Button>
          </div>
        </div>

        {/* Notes Section */}
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <h3 className="font-bold text-[var(--police-text-primary)] text-lg whitespace-nowrap">Notlar</h3>
            <div className="h-[2px] bg-black flex-1"></div>
          </div>
          <div className="flex items-start gap-3">
            {/* Note Card - Using NoteCard Component */}
            <NoteCard
              title="Dikkat Edilmeli"
              content="Yüksek hızlı mmnfmfg araç"
              date="01.01.0000"
              isPinned={true}
              fullContent="Yüksek hızlı mmnfmfg araç. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam at neque nibh vulputate tincidunt sit amet quis nunc. Integer a leo sit amet nunc aliquet hendrerit sodales in mulla. Ut condimentum dolor mi, ac convallis lacus ornare at. Mauris eget tincidunt quam. Sed aliquet libero et mi efficitur finibus. Pellentesque mi nibh, mollis id purus in, pulvinar posuere ligula. Aliquam sit amet vehicula est. Fusce lobortis eleifend elementum. In accumsan quis massa quis ornare. Morbi ultricies ut risus eget gravida."
              onDelete={() => console.log('Note deleted')}
            />

            {/* Add Button */}
            <Button
              variant="outline"
              size="sm"
              className="p-0 rounded-[16px] bg-[#F5F5F5] dark:bg-gray-700 border-0 flex-shrink-0 hover:bg-[#E5E5E5] dark:hover:bg-gray-600 transition-colors"
              style={{ width: '32px', height: '32px' }}
            >
              <Plus className="w-8 h-8 text-[#A5A5A5]" />
            </Button>
          </div>
        </div>
      </div>

      {/* Dialog for Vehicle Photos */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-md bg-white dark:bg-gray-800 rounded-2xl p-0 overflow-hidden border-0">
          <DialogClose className="absolute right-4 top-4 rounded-full bg-red-500 text-white hover:bg-red-600 p-1.5 z-50 transition-colors">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </DialogClose>
          
          <div className="p-6">
            <DialogHeader>
              <DialogTitle className="text-2xl font-extrabold text-[var(--police-text-primary)] mb-4">
                Dikkat Edilmeli
              </DialogTitle>
            </DialogHeader>
            
            <div className="mt-4 mb-6">
              <p className="text-sm text-[var(--police-text-primary)] leading-relaxed">
                Yüksek hızlı mmnfmfg araç. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam at neque nibh vulputate tincidunt sit amet quis nunc. Integer a leo sit amet nunc aliquet hendrerit sodales in mulla. Ut condimentum dolor mi, ac convallis lacus ornare at. Mauris eget tincidunt quam. Sed aliquet libero et mi efficitur finibus. Pellentesque mi nibh, mollis id purus in, pulvinar posuere ligula. Aliquam sit amet vehicula est. Fusce lobortis eleifend elementum. In accumsan quis massa quis ornare. Morbi ultricies ut risus eget gravida.
              </p>
            </div>

            <Button
              onClick={() => {
                // Handle delete
                setIsDialogOpen(false);
              }}
              className="w-full bg-[#FF6B6B] hover:bg-[#FF5252] text-white font-bold py-3 rounded-lg transition-colors"
            >
              Bu Raporu Sil
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}