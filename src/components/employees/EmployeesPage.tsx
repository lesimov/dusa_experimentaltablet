import { useState } from 'react';
import { Plus } from 'lucide-react';
import EmployeeCard from './EmployeeCard';
import SearchBar from './SearchBar';
import Filters from './Filters';
import EmployeeDetailPanel from './EmployeeDetailPanel';

// Mevcut asset - c0c2796b8ff4ab183ca5d6a6ce1cf2555120bd3c.png
import imgMuhittin1 from '@/assets/c0c2796b8ff4ab183ca5d6a6ce1cf2555120bd3c.png';

// TODO: Aşağıdaki görseller Figma'dan alınmalı:
// - 0b87f2f5e47ab69a0debc6e0f4fd0a2f066e4a85.png (Muhittin2 profil foto)
// - a1e5f8bff61a6f02c5c4e89d0ba8c70e61dd4a81.png (Muhittin3 profil foto)
// - 05f29ba3b29ee5fefdd1d2bf61d3ca869bc0ec9f.png (Muhittin4 profil foto)
// Şimdilik mevcut resim placeholder olarak kullanılıyor
const imgMuhittin2 = imgMuhittin1;
const imgMuhittin3 = imgMuhittin1;
const imgMuhittin4 = imgMuhittin1;

export interface Employee {
  id: string;
  name: string;
  rank: string;
  department: 'LSPD' | 'BCSO';
  avatar: string;
  isOnline: boolean;
  birthDate?: string;
  phone?: string;
  position?: string;
  notes?: string;
}

const mockEmployees: Employee[] = [
  {
    id: '1',
    name: 'Muhittin Böcek',
    rank: 'Sergeant II',
    department: 'LSPD',
    avatar: imgMuhittin1,
    isOnline: true,
    birthDate: '12.02.1990',
    phone: '1234567845',
    position: 'Polis Memuru',
    notes: 'Memur Notları',
  },
  {
    id: '2',
    name: 'Muhittin Sucu',
    rank: 'Sheriff',
    department: 'BCSO',
    avatar: imgMuhittin2,
    isOnline: true,
    birthDate: '15.06.1988',
    phone: '9876543210',
    position: 'Sheriff Yardımcısı',
    notes: '',
  },
  {
    id: '3',
    name: 'Muhittin Kıraç',
    rank: 'Sergeant II',
    department: 'LSPD',
    avatar: imgMuhittin3,
    isOnline: false,
    birthDate: '22.11.1992',
    phone: '5551234567',
    position: 'Polis Memuru',
    notes: '',
  },
  {
    id: '4',
    name: 'Muhittin Deli',
    rank: 'Sheriff',
    department: 'BCSO',
    avatar: imgMuhittin4,
    isOnline: false,
    birthDate: '08.03.1985',
    phone: '4445556677',
    position: 'Sheriff',
    notes: '',
  },
];

export default function EmployeesPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilters, setActiveFilters] = useState<string[]>([]);
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(
    mockEmployees[0]
  );

  const handleFilterChange = (filterId: string) => {
    if (filterId === 'all') {
      setActiveFilters([]);
      return;
    }

    if (activeFilters.includes(filterId)) {
      setActiveFilters(activeFilters.filter((f) => f !== filterId));
    } else {
      setActiveFilters([...activeFilters, filterId]);
    }
  };

  // Filter employees
  const filteredEmployees = mockEmployees.filter((employee) => {
    // Search filter
    if (
      searchQuery &&
      !employee.name.toLowerCase().includes(searchQuery.toLowerCase())
    ) {
      return false;
    }

    // Department filter
    if (activeFilters.length > 0) {
      if (!activeFilters.includes(employee.department)) {
        return false;
      }
    }

    return true;
  });

  return (
    <div className="flex h-full bg-white">
      {/* Left Sidebar */}
      <div
        className="flex flex-col border-r border-solid border-[#d9d9d9]"
        style={{
          width: '365px',
          padding: '26px 20px',
        }}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2">
            {/* Employee Icon */}
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 12C14.21 12 16 10.21 16 8C16 5.79 14.21 4 12 4C9.79 4 8 5.79 8 8C8 10.21 9.79 12 12 12ZM12 14C9.33 14 4 15.34 4 18V20H20V18C20 15.34 14.67 14 12 14Z" fill="black"/>
            </svg>
            <h1
              className="font-['Manrope',sans-serif] text-black"
              style={{
                fontSize: '23px',
                fontWeight: 800,
                lineHeight: '32px',
              }}
            >
              Çalışanlar
            </h1>
          </div>

          <button
            onClick={() => console.log('Çalışan Ekle clicked')}
            className="flex items-center justify-center gap-1.5 bg-[#23ad55] rounded-[4px] hover:opacity-90 transition-opacity"
            style={{
              height: '24px',
              padding: '4px 8px',
            }}
          >
            <Plus size={12} className="text-white" strokeWidth={2.5} />
            <span
              className="font-['Manrope',sans-serif] text-white"
              style={{
                fontSize: '12px',
                fontWeight: 500,
                lineHeight: '16px',
              }}
            >
              Çalışan Ekle
            </span>
          </button>
        </div>

        {/* Search Bar */}
        <div className="mb-4">
          <SearchBar
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder="Var olan çalışanları ara..."
          />
        </div>

        {/* Filters */}
        <div className="mb-4">
          <Filters
            activeFilters={activeFilters}
            onFilterChange={handleFilterChange}
          />
        </div>

        {/* Employee List - Scrollable */}
        <div
          className="flex flex-col gap-[10px] overflow-y-auto flex-1 pr-1"
          style={{
            scrollbarWidth: 'thin',
            scrollbarColor: '#d9d9d9 transparent',
          }}
        >
          {filteredEmployees.map((employee) => (
            <EmployeeCard
              key={employee.id}
              employee={employee}
              isSelected={selectedEmployee?.id === employee.id}
              onShowClick={() => setSelectedEmployee(employee)}
            />
          ))}

          {filteredEmployees.length === 0 && (
            <div className="text-center py-8">
              <p className="text-[#a5a5a5] text-sm font-['Manrope',sans-serif]">Çalışan bulunamadı</p>
            </div>
          )}
        </div>
      </div>

      {/* Right Sidebar - Employee Details */}
      <div className="flex-1 overflow-y-auto">
        {selectedEmployee ? (
          <EmployeeDetailPanel
            employee={selectedEmployee}
            onNotesChange={(notes) => {
              // Update notes in state
              const updatedEmployees = mockEmployees.map((emp) =>
                emp.id === selectedEmployee.id ? { ...emp, notes } : emp
              );
              console.log('Notes updated:', notes);
            }}
          />
        ) : (
          <div className="flex items-center justify-center h-full">
            <p className="text-[#a5a5a5] text-sm">Bir çalışan seçin</p>
          </div>
        )}
      </div>
    </div>
  );
}