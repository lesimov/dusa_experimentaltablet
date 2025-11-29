import { useState } from 'react';
import { Search } from 'lucide-react';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import CitizenDetails from './CitizenDetails';

interface Citizen {
  id: number;
  name: string;
  photo?: string;
  gender: string;
  birthDate: string;
  job: string;
  phone: string;
  isWanted: boolean;
  isInJail: boolean;
}

const mockCitizens: Citizen[] = [
  { id: 1, name: 'Mehmet Haseki', photo: '', gender: 'Erkek', birthDate: '01.01.1999', job: 'Tamirci', phone: '1234567890', isWanted: true, isInJail: false },
  { id: 2, name: 'Mehmet Kuş', photo: '', gender: 'Erkek', birthDate: '15.05.1995', job: 'Şoför', phone: '0987654321', isWanted: false, isInJail: false },
  { id: 3, name: 'Mehmet Alev', photo: '', gender: 'Erkek', birthDate: '22.03.1998', job: 'Doktor', phone: '1122334455', isWanted: false, isInJail: false },
  { id: 4, name: 'Mehmet Kurt', photo: '', gender: 'Erkek', birthDate: '10.11.1992', job: 'Mühendis', phone: '5544332211', isWanted: false, isInJail: true },
  { id: 5, name: 'Mehmet Yağcı', photo: '', gender: 'Erkek', birthDate: '08.07.1990', job: 'Öğretmen', phone: '6677889900', isWanted: false, isInJail: false },
  { id: 6, name: 'Mehmet Nem', photo: '', gender: 'Erkek', birthDate: '25.12.1997', job: 'Hemşire', phone: '9988776655', isWanted: false, isInJail: false },
  { id: 7, name: 'Mehmet Ahmet', photo: '', gender: 'Erkek', birthDate: '03.09.1994', job: 'Polis', phone: '1231231234', isWanted: false, isInJail: false },
];

export default function Database() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCitizen, setSelectedCitizen] = useState<Citizen | null>(null);

  const filteredCitizens = mockCitizens.filter(citizen =>
    citizen.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase();
  };

  return (
    <div className="flex gap-4 h-full">
      {/* Left Side - Citizens List */}
      <div className="bg-[var(--police-card-bg)] rounded-2xl p-6 flex flex-col" style={{ width: '365px', height: '676px', boxShadow: '0px 0px 20px -5px var(--police-card-shadow)' }}>
        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="flex items-center gap-2">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M17 21V19C17 17.9391 16.5786 16.9217 15.8284 16.1716C15.0783 15.4214 14.0609 15 13 15H5C3.93913 15 2.92172 15.4214 2.17157 16.1716C1.42143 16.9217 1 17.9391 1 19V21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M9 11C11.2091 11 13 9.20914 13 7C13 4.79086 11.2091 3 9 3C6.79086 3 5 4.79086 5 7C5 9.20914 6.79086 11 9 11Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M23 21V19C22.9993 18.1137 22.7044 17.2528 22.1614 16.5523C21.6184 15.8519 20.8581 15.3516 20 15.13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M16 3.13C16.8604 3.35031 17.623 3.85071 18.1676 4.55232C18.7122 5.25392 19.0078 6.11683 19.0078 7.005C19.0078 7.89318 18.7122 8.75608 18.1676 9.45769C17.623 10.1593 16.8604 10.6597 16 10.88" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <h2 className="text-2xl font-extrabold tracking-tight text-[var(--police-text-primary)] font-[Manrope] text-[24px] font-bold">Vatandaş Arama</h2>
          </div>
        </div>

        {/* Search Bar */}
        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Mehmet"
            className="pl-10 bg-[var(--police-gray-bg)] border-[var(--police-border)] rounded-lg"
          />
        </div>

        {/* Citizens List */}
        <div className="flex-1 overflow-y-auto space-y-2 scrollbar-hidden">
          {filteredCitizens.map((citizen) => (
            <button
              key={citizen.id}
              onClick={() => setSelectedCitizen(citizen)}
              className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all hover:bg-gray-100 dark:hover:bg-gray-800 ${
                selectedCitizen?.id === citizen.id 
                  ? 'bg-gray-100 dark:bg-gray-800 shadow-sm' 
                  : ''
              }`}
            >
              <Avatar className="w-12 h-12 border-2 border-[var(--police-border)]">
                <AvatarImage src={citizen.photo} alt={citizen.name} />
                <AvatarFallback className="bg-gradient-to-br from-gray-400 to-gray-500 text-white font-bold">
                  {getInitials(citizen.name)}
                </AvatarFallback>
              </Avatar>

              <div className="flex-1 text-left">
                <p className="font-semibold text-[var(--police-text-primary)]">{citizen.name}</p>
              </div>

              {citizen.isInJail && (
                <Badge 
                  className="font-bold px-3 py-1 rounded-[5px]"
                  style={{
                    border: '1px solid #DC2626',
                    background: '#FFC9B3',
                    color: 'white',
                    fontSize: '10px'
                  }}
                >
                  HAPİSTE
                </Badge>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Right Side - Citizen Details (Placeholder) */}
      <div className="bg-[var(--police-card-bg)] rounded-2xl p-6 overflow-y-auto overflow-x-hidden [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]" style={{ width: '456px', height: '698px', boxShadow: '0px 0px 20px -5px var(--police-card-shadow)' }}>
        {selectedCitizen ? (
          <CitizenDetails citizen={selectedCitizen} />
        ) : (
          <div className="flex items-center justify-center h-full">
            <div className="text-center text-[var(--police-text-muted)]">
              <svg className="w-16 h-16 mx-auto mb-4 opacity-20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M20 21V19C20 17.9391 19.5786 16.9217 18.8284 16.1716C18.0783 15.4214 17.0609 15 16 15H8C6.93913 15 5.92172 15.4214 5.17157 16.1716C4.42143 16.9217 4 17.9391 4 19V21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M12 11C14.2091 11 16 9.20914 16 7C16 4.79086 14.2091 3 12 3C9.79086 3 8 4.79086 8 7C8 9.20914 9.79086 11 12 11Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <p className="text-lg">Bir vatandaş seçin</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}