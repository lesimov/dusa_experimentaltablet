import { useState } from 'react';
import { Search } from 'lucide-react';
import { Input } from '../ui/input';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import AlertCard from '../ui/AlertCard';
// Mevcut asset - profil fotoğrafı placeholder
import profilePlaceholder from '@/assets/34603f2effda207851634f6f36ddceaaf0658c7f.png';

// TODO: Aşağıdaki görsel Figma'dan alınmalı:
// - 1ea3e0c5a8659cefb608bedfe3f54ae647a7b821.png (Mahkum profil fotoğrafı - mugshot)
// Şimdilik mevcut placeholder kullanılıyor
const prisonerPhoto = profilePlaceholder;

interface Prisoner {
  id: number;
  name: string;
  photo: string;
  crimeDescription: string;
  crimeType: string;
  remainingDays: number;
}

export default function PrisonDatabase() {
  const [selectedPrisoner, setSelectedPrisoner] = useState<number | null>(1);
  const [searchQuery, setSearchQuery] = useState('');

  const prisoners: Prisoner[] = [
    {
      id: 1,
      name: 'Mehmet Haseki',
      photo: prisonerPhoto,
      crimeDescription: 'Ceza Açıklaması',
      crimeType: 'Adam Yaralama',
      remainingDays: 1
    },
    {
      id: 2,
      name: 'Mehmet Kalyoncu',
      photo: prisonerPhoto,
      crimeDescription: 'Ceza Açıklaması',
      crimeType: 'Adam Yaralama',
      remainingDays: 2
    },
    {
      id: 3,
      name: 'Mehmet Ahmet',
      photo: prisonerPhoto,
      crimeDescription: 'Ceza Açıklaması',
      crimeType: 'Adam Yaralama',
      remainingDays: 10
    },
    {
      id: 4,
      name: 'Mehmet Kudretlileri',
      photo: prisonerPhoto,
      crimeDescription: 'Ceza Açıklaması',
      crimeType: 'Adam Yaralama',
      remainingDays: 365
    }
  ];

  const filteredPrisoners = prisoners.filter(prisoner =>
    prisoner.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex gap-6 h-full">
      {/* Left Panel - Prisoner List */}
      <div className="flex-shrink-0 bg-[var(--police-card-bg)] rounded-2xl p-6 flex flex-col" style={{ width: '402px', height: '676px', boxShadow: '0px 0px 20px -5px var(--police-card-shadow)' }}>
        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="flex items-center gap-2">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-[var(--police-text-primary)]">
              <rect x="3" y="3" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="2"/>
              <path d="M3 9h18M9 3v18" stroke="currentColor" strokeWidth="2"/>
            </svg>
            <h2 className="text-2xl font-extrabold tracking-tight text-[var(--police-text-primary)] font-[Manrope] text-[24px] font-bold">Hapis Verileri</h2>
          </div>
        </div>

        {/* Search Bar */}
        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input
            type="text"
            placeholder="Mehmet"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 bg-[var(--police-gray-bg)] border-[var(--police-border)] rounded-lg"
          />
        </div>

        {/* Prisoner Grid */}
        <div className="flex-1 overflow-y-auto overflow-x-visible scrollbar-hidden">
          <div className="grid grid-cols-2 gap-4">
            {filteredPrisoners.map((prisoner) => (
              <div
                key={prisoner.id}
                onClick={() => setSelectedPrisoner(prisoner.id)}
                className={`bg-[#f4f4f4] dark:bg-gray-700 rounded-2xl border-2 cursor-pointer transition-all hover:border-gray-600 dark:hover:border-gray-500 overflow-hidden ${
                  selectedPrisoner === prisoner.id 
                    ? 'border-[#3b82f6] dark:border-[#60a5fa] shadow-lg' 
                    : 'border-[#a5a5a5] dark:border-gray-600'
                }`}
                style={{ height: '230px' }}
              >
                <div className="box-border flex flex-col p-2 relative size-full">
                  {/* Mugshot Photo - Small at top */}
                  <div className="w-full h-[70px] pointer-events-none relative rounded-lg shrink-0 mb-1.5">
                    <ImageWithFallback
                      src={prisoner.photo || profilePlaceholder}
                      alt={prisoner.name}
                      className="absolute inset-0 max-w-none object-cover rounded-lg size-full"
                    />
                    <div aria-hidden="true" className="absolute border border-[#a5a5a5] dark:border-gray-600 border-solid inset-0 rounded-lg" />
                  </div>

                  {/* Name */}
                  <div className="flex flex-col font-['Manrope',sans-serif] font-extrabold justify-center leading-tight mb-1 text-[14px] text-black dark:text-white text-center tracking-[-0.7px]">
                    <p>{prisoner.name}</p>
                  </div>

                  {/* Crime Description with decorative lines */}
                  <div className="relative flex items-center justify-center gap-1.5 w-full mb-1">
                    <div className="flex-1 h-px bg-gradient-to-r from-transparent via-[#a5a5a5] to-[#a5a5a5]"></div>
                    <p className="font-['Manrope',sans-serif] font-medium italic text-[9px] text-[#a5a5a5] tracking-[-0.3px] whitespace-nowrap">
                      {prisoner.crimeDescription}
                    </p>
                    <div className="flex-1 h-px bg-gradient-to-l from-transparent via-[#a5a5a5] to-[#a5a5a5]"></div>
                  </div>

                  {/* Crime Type */}
                  <div className="flex flex-col font-['Manrope',sans-serif] font-extrabold justify-center leading-tight mb-1.5 text-[12px] text-[#040404] dark:text-white text-center tracking-[-0.6px]">
                    <p>{prisoner.crimeType}</p>
                  </div>

                  {/* Kalan Süresi Label - Underlined */}
                  <div className="flex items-center justify-center w-full mb-1">
                    <div className="relative inline-block">
                      <p className="font-['Manrope',sans-serif] font-bold text-[10px] text-[#040404] dark:text-white text-center tracking-[-0.5px] whitespace-nowrap">
                        Kalan Süresi
                      </p>
                      <div className="absolute bottom-[-1px] left-0 right-0 h-[1px] bg-black dark:bg-white"></div>
                    </div>
                  </div>

                  {/* Days Badge */}
                  <div className="flex justify-center mb-2">
                    <div className="bg-[rgba(165,165,165,0.3)] dark:bg-gray-600 relative rounded-lg px-3 py-1">
                      <div className="flex flex-col font-['Manrope',sans-serif] font-extrabold justify-center leading-tight text-[14px] text-black dark:text-white text-center tracking-[-0.7px]">
                        <p className="whitespace-nowrap">{prisoner.remainingDays} Gün</p>
                      </div>
                      <div aria-hidden="true" className="absolute border border-[#a5a5a5] dark:border-gray-500 border-dashed inset-0 pointer-events-none rounded-lg" />
                    </div>
                  </div>

                  {/* Action Buttons - Compact at bottom */}
                  <div className="grid grid-cols-3 gap-1.5 mt-auto">
                    {/* Release Button */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        // Handle release
                      }}
                      className="bg-[rgba(47,204,89,0.6)] hover:bg-[rgba(47,204,89,0.8)] h-[24px] relative rounded-lg transition-all"
                    >
                      <div className="flex h-full items-center justify-center">
                        <div className="relative shrink-0 size-[16px]">
                          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17 17">
                            <g clipPath="url(#clip0_14_499)">
                              <path d="M1.5 15.5L15.5 1.5M1.5 1.5L15.5 15.5" stroke="#23AD55" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                            </g>
                            <defs>
                              <clipPath id="clip0_14_499">
                                <rect fill="white" height="17" width="17" />
                              </clipPath>
                            </defs>
                          </svg>
                        </div>
                      </div>
                      <div aria-hidden="true" className="absolute border border-[#23ad55] border-dashed inset-0 pointer-events-none rounded-lg" />
                    </button>

                    {/* Fine Button */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        // Handle fine
                      }}
                      className="bg-[rgba(220,195,34,0.5)] hover:bg-[rgba(220,195,34,0.7)] h-[24px] relative rounded-lg transition-all"
                    >
                      <div className="flex h-full items-center justify-center">
                        <div className="relative shrink-0 size-[14px]">
                          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15 15">
                            <g clipPath="url(#clip0_14_506)">
                              <path d="M1.5 13.5L13.5 1.5M1.5 1.5L13.5 13.5" stroke="#EAB308" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                            </g>
                            <defs>
                              <clipPath id="clip0_14_506">
                                <rect fill="white" height="15" width="15" />
                              </clipPath>
                            </defs>
                          </svg>
                        </div>
                      </div>
                      <div aria-hidden="true" className="absolute border border-dashed border-yellow-500 inset-0 pointer-events-none rounded-lg" />
                    </button>

                    {/* Add Time Button */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        // Handle add time
                      }}
                      className="bg-[rgba(237,0,0,0.35)] hover:bg-[rgba(237,0,0,0.5)] h-[24px] relative rounded-lg transition-all"
                    >
                      <div className="flex h-full items-center justify-center">
                        <div className="relative shrink-0 size-[14px]">
                          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15 15">
                            <g clipPath="url(#clip0_14_489)">
                              <path d="M1.5 13.5L13.5 1.5M1.5 1.5L13.5 13.5" stroke="#FF0000" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                            </g>
                            <defs>
                              <clipPath id="clip0_14_489">
                                <rect fill="white" height="15" width="15" />
                              </clipPath>
                            </defs>
                          </svg>
                        </div>
                      </div>
                      <div aria-hidden="true" className="absolute border border-[red] border-dashed inset-0 pointer-events-none rounded-lg" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Panel - Prisoner Details */}
      <div className="flex-1 bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 overflow-y-auto scrollbar-hide" style={{ width: '456px', height: '698px' }}>
        {selectedPrisoner ? (
          <div className="space-y-6">
            {/* Top Section - Profile Info */}
            <div className="flex gap-4">
              {/* Large Profile Photo - Left (120x129) */}
              <div className="flex-shrink-0">
                <div className="h-[129px] relative rounded-[12px] w-[120px]">
                  <ImageWithFallback
                    src={prisonerPhoto}
                    alt="Prisoner Photo"
                    className="absolute inset-0 max-w-none object-cover rounded-[12px] size-full"
                  />
                </div>
              </div>

              {/* Info Grid - Right - 3 Rows */}
              <div className="flex-1 flex flex-col gap-2.5">
                {/* Row 1: İsim-Soyisim + Cinsiyet */}
                <div className="grid grid-cols-[1.6fr_1fr] gap-2.5">
                  {/* İsim - Soyisim */}
                  <fieldset className="border border-[#A5A5A5] rounded-[8px] px-3 bg-white dark:bg-gray-800 flex items-center h-[29.5px]">
                    <legend className="px-1 text-[8px] font-bold text-[#A5A5A5]">İsim - Soyisim</legend>
                    <p className="text-[13px] font-extrabold text-black dark:text-white leading-none truncate">Mehmet Kalyoncu</p>
                  </fieldset>

                  {/* Cinsiyet */}
                  <fieldset className="border border-[#A5A5A5] rounded-[8px] px-3 bg-white dark:bg-gray-800 flex items-center h-[29.5px]">
                    <legend className="px-1 text-[8px] font-bold text-[#A5A5A5]">Cinsiyet</legend>
                    <p className="text-[13px] font-extrabold text-black dark:text-white leading-none truncate">Erkek</p>
                  </fieldset>
                </div>

                {/* Row 2: Doğum Tarihi + Telefon */}
                <div className="grid grid-cols-2 gap-2.5">
                  {/* Doğum Tarihi */}
                  <fieldset className="border border-[#A5A5A5] rounded-[8px] px-3 bg-white dark:bg-gray-800 flex items-center h-[29.5px]">
                    <legend className="px-1 text-[8px] font-bold text-[#A5A5A5]">Doğum Tarihi</legend>
                    <div className="flex items-center gap-2">
                      <p className="text-[13px] font-extrabold text-black dark:text-white leading-none">01.01.1999</p>
                      <svg className="size-[14px]" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
                        <path d="M0.6925 5.1325L2.195 3.4525L2.5475 3.805L0.8675 5.3075L0.6925 5.1325Z" id="Vector" stroke="rgba(165, 165, 165, 1)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                      </svg>
                    </div>
                  </fieldset>

                  {/* Telefon Numarası */}
                  <fieldset className="border border-[#A5A5A5] rounded-[8px] px-3 bg-white dark:bg-gray-800 flex items-center h-[29.5px]">
                    <legend className="px-1 text-[8px] font-bold text-[#A5A5A5]">Telefon Numarası</legend>
                    <p className="text-[12px] font-extrabold text-black dark:text-white leading-none truncate">1234567890</p>
                  </fieldset>
                </div>

                {/* Row 3: Meslek + HAPİSTE */}
                <div className="grid grid-cols-[1.6fr_1fr] gap-2.5">
                  {/* Meslek */}
                  <fieldset className="border border-[#A5A5A5] rounded-[8px] px-3 bg-white dark:bg-gray-800 flex items-center h-[29.5px]">
                    <legend className="px-1 text-[8px] font-bold text-[#A5A5A5]">Meslek</legend>
                    <p className="text-[13px] font-extrabold text-black dark:text-white leading-none truncate">Tamirci</p>
                  </fieldset>

                  {/* HAPİSTE Badge */}
                  <div className="bg-[rgba(255,0,0,0.5)] box-border flex items-center justify-center h-[29.5px] px-[3px] py-[8px] rounded-[8px] relative">
                    <div aria-hidden="true" className="absolute border border-[red] border-solid inset-0 pointer-events-none rounded-[8px]" />
                    <div className="flex flex-col font-['Manrope',sans-serif] font-bold justify-center leading-[0] relative text-[14px] text-center text-white">
                      <p className="leading-[19px]">HAPİSTE</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Ceza Süresi Section */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <h3 className="text-[18px] font-extrabold text-black dark:text-white tracking-[-0.9px]">
                  Ceza Süresi
                </h3>
                <div className="flex-1 h-[1px] bg-black dark:bg-white"></div>
              </div>
              <div className="flex items-center gap-2">
                <span className="bg-[#FF6B6B] text-white px-4 py-1.5 rounded-lg font-extrabold text-[14px] tracking-[-0.7px]">
                  6 Ay
                </span>
                <button className="w-8 h-8 rounded-lg border-2 border-dashed border-[#a5a5a5] dark:border-gray-500 flex items-center justify-center hover:border-gray-600 dark:hover:border-gray-400 transition-all">
                  <span className="text-[#a5a5a5] text-[20px] leading-none">+</span>
                </button>
              </div>
            </div>

            {/* Ceza Sebebi Section */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <h3 className="text-[18px] font-extrabold text-black dark:text-white tracking-[-0.9px]">
                  Ceza Sebebi
                </h3>
                <div className="flex-1 h-[1px] bg-black dark:bg-white"></div>
              </div>
              <div className="flex items-center gap-3">
                <div className="bg-white dark:bg-gray-800 border-2 border-[#e5e5e5] dark:border-gray-600 rounded-2xl p-2.5" style={{ maxWidth: '145px', minHeight: '90px' }}>
                  <h4 className="text-[14px] font-extrabold text-black dark:text-white tracking-[-0.7px] mb-0.5 text-center">
                    Saldırı (Hafif)
                  </h4>
                  <p className="text-[9px] text-[#a5a5a5] mb-2 text-center">Hafif Yaralanmalar</p>
                  <div className="grid grid-cols-2 gap-x-2 gap-y-1">
                    {/* Ceza Süresi */}
                    <div className="text-center">
                      <p className="text-[9px] text-[#a5a5a5] mb-1">Ceza Süresi</p>
                      <span className="bg-[#FF6B6B] text-white px-2.5 py-1 rounded-lg font-bold text-[11px] tracking-[-0.55px] inline-block">
                        6 Ay
                      </span>
                    </div>
                    {/* Para Cezası */}
                    <div className="text-center">
                      <p className="text-[9px] text-[#a5a5a5] mb-1">Para Cezası</p>
                      <span className="bg-[#FF6B6B] text-white px-2.5 py-1 rounded-lg font-bold text-[11px] tracking-[-0.55px] inline-block">
                        1000₺
                      </span>
                    </div>
                  </div>
                </div>
                <button className="w-8 h-8 rounded-lg border-2 border-dashed border-[#a5a5a5] dark:border-gray-500 flex items-center justify-center hover:border-gray-600 dark:hover:border-gray-400 transition-all flex-shrink-0">
                  <span className="text-[#a5a5a5] text-[20px] leading-none">+</span>
                </button>
              </div>
            </div>

            {/* Sorumlu Memur Section */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <h3 className="text-[20px] font-extrabold text-black dark:text-white tracking-[-1px]">
                  Sorumlu Memur
                </h3>
                <div className="flex-1 h-[2px] bg-black dark:bg-white"></div>
              </div>
              <div className="flex items-center gap-3">
                <div className="bg-[#f4f4f4] dark:bg-gray-700 border-2 border-[#e5e5e5] dark:border-gray-600 rounded-2xl p-4 flex items-center gap-4 flex-1">
                  {/* Officer Photo */}
                  <div className="w-[80px] h-[80px] rounded-2xl overflow-hidden border-2 border-[#a5a5a5] dark:border-gray-600 flex-shrink-0">
                    <ImageWithFallback
                      src="https://images.unsplash.com/photo-1657160929797-4918e27b0678?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb2xpY2UlMjBvZmZpY2VyJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzYzNTU3MDM5fDA&ixlib=rb-4.1.0&q=80&w=1080"
                      alt="Officer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-[20px] font-extrabold text-black dark:text-white tracking-[-1px] mb-1">
                      Ahmet Çimri
                    </h4>
                    <p className="text-[12px] text-[#6b7280] dark:text-gray-400 mb-2">Federal Araştırma Bürosu</p>
                    <p className="text-[14px] font-extrabold text-black dark:text-white tracking-[-0.7px]">
                      Sicil No: <span className="font-extrabold">#1234567890</span>
                    </p>
                  </div>
                </div>
                <button className="w-[52px] h-[90px] rounded-2xl bg-[#e5e5e5] dark:bg-gray-600 flex items-center justify-center hover:bg-[#d4d4d4] dark:hover:bg-gray-500 transition-all flex-shrink-0">
                  <span className="text-[#9ca3af] dark:text-gray-400 text-[28px] leading-none font-light">+</span>
                </button>
              </div>
            </div>

            {/* Notlar Section */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <h3 className="text-[18px] font-extrabold text-black dark:text-white tracking-[-0.9px]">
                  Notlar
                </h3>
                <div className="flex-1 h-[1px] bg-black dark:bg-white"></div>
              </div>
              <div className="flex items-start gap-3">
                {/* Note Card - Figma Design */}
                <AlertCard
                  title="Dikkat Edilmeli"
                  description="En yakın arkadaşı mafya lideri"
                  date="01.01.0000"
                  isPinned={true}
                  onDelete={() => console.log('Delete note')}
                  onPin={() => console.log('Toggle pin')}
                  onDateChange={(newDate) => console.log('Date changed to:', newDate)}
                />
                {/* Add Button - Outside the card */}
                <button className="w-8 h-8 rounded-lg border-2 border-dashed border-[#a5a5a5] dark:border-gray-500 flex items-center justify-center hover:border-gray-600 dark:hover:border-gray-400 transition-all flex-shrink-0">
                  <span className="text-[#a5a5a5] text-[20px] leading-none">+</span>
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-center h-full">
            <p className="text-gray-400 text-lg">Bir mahkum seçin</p>
          </div>
        )}
      </div>
    </div>
  );
}