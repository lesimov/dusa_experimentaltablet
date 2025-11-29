import { useState } from 'react';
import { Search, Plus, CalendarDays } from 'lucide-react';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogClose } from '../ui/dialog';
import AlertCard from '../ui/AlertCard';
import NoteCard from '../ui/NoteCard';

interface CitizenDetailsProps {
  citizen: {
    id: number;
    name: string;
    photo?: string;
    gender: string;
    birthDate: string;
    job: string;
    phone: string;
    isWanted: boolean;
    isInJail: boolean;
  };
}

export default function CitizenDetails({ citizen }: CitizenDetailsProps) {
  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase();
  };

  const [isDialogOpen, setIsDialogOpen] = useState(false);

  return (
    <div className="flex flex-col gap-4 h-full pb-6">
      {/* Top Section - Photo and Basic Info */}
      <div className="flex gap-3 w-full max-w-full" style={{ height: '137px' }}>
        {/* Profile Photo */}
        <div className="flex-shrink-0">
          <div className="rounded-xl overflow-hidden border-2 border-[var(--police-border)]" style={{ width: '129px', height: '120px' }}>
            {citizen.photo ? (
              <ImageWithFallback src={citizen.photo} alt={citizen.name} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-gray-400 to-gray-500 flex items-center justify-center text-white text-4xl font-bold">
                {getInitials(citizen.name)}
              </div>
            )}
          </div>
        </div>

        {/* Basic Info Grid */}
        <div className="flex-1 grid grid-cols-10 gap-x-[7px] gap-y-2 auto-rows-min min-w-0">
          {/* Row 1: Name (70%) and Gender (30%) */}
          <div className="relative col-span-7 min-w-0">
            <fieldset className="border border-[#A5A5A5] rounded-[8px] px-3 bg-white dark:bg-gray-800 flex items-center h-[37.5px]">
              <legend className="px-1 text-[8px] font-bold text-[#A5A5A5]">İsim - Soyisim</legend>
              <p className="text-sm font-extrabold text-[var(--police-text-primary)] leading-none truncate">{citizen.name}</p>
            </fieldset>
          </div>

          <div className="relative col-span-3 min-w-0">
            <fieldset className="border border-[#A5A5A5] rounded-[8px] px-3 bg-white dark:bg-gray-800 flex items-center h-[37.5px]">
              <legend className="px-1 text-[8px] font-bold text-[#A5A5A5]">Cinsiyet</legend>
              <p className="text-sm font-extrabold text-[var(--police-text-primary)] leading-none">{citizen.gender}</p>
            </fieldset>
          </div>

          {/* Row 2: Birth Date (40%) and Phone (60%) */}
          <div className="relative col-span-4 min-w-0">
            <fieldset className="border border-[#A5A5A5] rounded-[8px] px-3 bg-white dark:bg-gray-800 flex items-center h-[37.5px]">
              <legend className="px-1 text-[8px] font-bold text-[#A5A5A5]">Doğum Tarihi</legend>
              <div className="flex items-center gap-1.5 w-full">
                <p className="text-sm font-extrabold text-[var(--police-text-primary)] flex-1 leading-none">{citizen.birthDate}</p>
                <CalendarDays className="w-4 h-4 text-[#A5A5A5] flex-shrink-0" />
              </div>
            </fieldset>
          </div>

          <div className="relative col-span-6 min-w-0">
            <fieldset className="border border-[#A5A5A5] rounded-[8px] px-3 bg-white dark:bg-gray-800 flex items-center h-[37.5px]">
              <legend className="px-1 text-[8px] font-bold text-[#A5A5A5]">Telefon Numarası</legend>
              <div className="flex items-center gap-2 w-full">
                <p className="text-[13px] font-extrabold text-[var(--police-text-primary)] leading-none truncate">{citizen.phone}</p>
                <button
                  onClick={(e) => {
                    navigator.clipboard.writeText(citizen.phone);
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

          {/* Row 3: Job (45%) and Wanted Badge (55%) */}
          <div className="relative col-span-4 min-w-0">
            <fieldset className="border border-[#A5A5A5] rounded-[8px] px-3 bg-white dark:bg-gray-800 flex items-center h-[37.5px]">
              <legend className="px-1 text-[8px] font-bold text-[#A5A5A5]">Meslek</legend>
              <p className="text-sm font-extrabold text-[var(--police-text-primary)] leading-none">{citizen.job}</p>
            </fieldset>
          </div>

          {/* Wanted Badge */}
          {citizen.isWanted && (
            <div className="relative col-span-6 min-w-0">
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
        {/* Licenses Section */}
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <h3 className="font-bold text-[var(--police-text-primary)] text-lg whitespace-nowrap text-[16px]">Lisanslar</h3>
            <div className="h-[2px] bg-black flex-1"></div>
          </div>
          <div className="flex items-center gap-2">
            <Badge className="bg-green-500 hover:bg-green-600 text-white px-3 py-1.5 rounded-md font-semibold">
              Sürücü Lisansı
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

        {/* Vehicles Section */}
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <h3 className="font-bold text-[var(--police-text-primary)] text-lg whitespace-nowrap">Sahip Olunan Araçlar</h3>
            <div className="h-[2px] bg-black flex-1"></div>
          </div>
          <div className="flex items-center gap-2">
            <Badge className="bg-[#E67240] hover:bg-[#d66335] text-white px-3 py-1.5 rounded-md font-semibold">
              Araç #34AFK356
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

        {/* Houses Section */}
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <h3 className="font-bold text-[var(--police-text-primary)] text-lg whitespace-nowrap">Sahip Olunan Konutlar</h3>
            <div className="h-[2px] bg-black flex-1"></div>
          </div>
          <div className="flex items-center gap-2">
            <Badge className="bg-[#406FFF] hover:bg-[#3560e6] text-white px-3 py-1.5 rounded-md font-semibold">
              House Le Voute St. 2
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

        {/* Weapons Section */}
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <h3 className="font-bold text-[var(--police-text-primary)] text-lg whitespace-nowrap">Kayıtlı Silahlar</h3>
            <div className="h-[2px] bg-black flex-1"></div>
          </div>
          <div className="flex items-center gap-2">
            <Badge className="bg-black hover:bg-gray-800 text-white px-3 py-1.5 rounded-md font-semibold">
              1x Deser Eagle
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

        {/* Criminal Record Section */}
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <h3 className="font-bold text-[var(--police-text-primary)] text-lg whitespace-nowrap">Suç ve Ceza Geçmişi</h3>
            <div className="h-[2px] bg-black flex-1"></div>
          </div>
          <div className="flex items-center gap-2">
            <Badge className="bg-[#DC2626] hover:bg-[#c41e1e] text-white px-3 py-1.5 rounded-md font-semibold">
              Kasten Adam Yaralama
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
            <h3 className="font-bold text-[var(--police-text-primary)] whitespace-nowrap" style={{ fontSize: '20px' }}>Notlar</h3>
            <div className="h-[2px] bg-black flex-1"></div>
          </div>
          <div className="flex items-start gap-4">
            {/* Note Card - Using NoteCard Component */}
            <NoteCard
              title="Dikkat Edilmeli"
              content="En yakın arkadaşı mafya lideri"
              date="01.01.0000"
              isPinned={true}
              fullContent="En yakın arkadaşı mafya lideri. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam at neque nibh vulputate tincidunt sit amet quis nunc. Integer a leo sit amet nunc aliquet hendrerit sodales in mulla. Ut condimentum dolor mi, ac convallis lacus ornare at. Mauris eget tincidunt quam. Sed aliquet libero et mi efficitur finibus. Pellentesque mi nibh, mollis id purus in, pulvinar posuere ligula. Aliquam sit amet vehicula est. Fusce lobortis eleifend elementum. In accumsan quis massa quis ornare. Morbi ultricies ut risus eget gravida."
              onDelete={() => console.log('Note deleted')}
            />

            {/* Add Button - Outside the card */}
            <button
              className="rounded-lg bg-transparent border-2 border-dashed border-gray-400 dark:border-gray-600 flex-shrink-0 hover:border-gray-500 dark:hover:border-gray-500 transition-colors flex items-center justify-center"
              style={{ width: '50px', height: '50px' }}
            >
              <Plus className="w-8 h-8 text-gray-400 dark:text-gray-600" strokeWidth={2.5} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}