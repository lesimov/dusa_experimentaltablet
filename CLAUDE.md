# CLAUDE.md - Proje Memory Dosyası

## KRITIK KURALLAR (MEMORIZE)

### 1. Front End Design Skill Zorunluluğu
- **Bu proje boyunca `front-end-design` skill KULLANILMAK ZORUNDADIR**
- Her tasarım implementasyonunda bu skill aktif edilmelidir

### 2. Figma MCP Entegrasyonu
- Figma MCP ile çekilen tüm tasarımlar **PIXEL PERFECT** şekilde geçirilmelidir
- **ÖNEMLI**: Figma tasarımından direkt çekilen context'te LAYOUTLAR BOZUKTUR
- Figma MCP'den sadece şunları çek:
  - Renkler (colors)
  - Fontlar (fonts)
  - Piksel değerleri (px values)
  - Spacing değerleri
- **LAYOUT için**: Figma MCP ile çekilen SCREENSHOT'u kullan, context'teki layout bilgisini KULLANMA

### 3. Uygulama Entegrasyonu
- Bu uygulama sonradan halihazırda olan bir tablet sistemine eklenecektir
- Mevcut yapıya uyumlu çalışması gerekir

---

## PROJE GENEL BAKIŞ

### Proje Türü
- **Tablet Uygulaması** (Police/Law Enforcement - FiveM Roleplay)
- **Dil**: Türkçe lokalizasyon
- **Hedef Boyut**: 1194px × 821px (tablet optimized)

### Teknoloji Stack

| Kategori | Teknoloji |
|----------|-----------|
| Framework | React 18.3.1 + TypeScript |
| Build Tool | Vite 6.3.5 (port 3000) |
| Styling | Tailwind CSS 4.1.3 |
| UI Library | Shadcn/UI + Radix UI |
| Charts | Recharts 2.15.2 |
| Icons | Lucide React 0.487.0 |
| Forms | React Hook Form 7.55.0 |

### Dizin Yapısı

```
src/
├── main.tsx              # Entry point
├── App.tsx               # Root component
├── index.css             # Global Tailwind styles
├── assets/               # PNG dosyaları
├── components/           # React components (78 TSX)
│   ├── ui/               # Shadcn/UI wrappers (40+)
│   ├── dashboard/        # Dashboard modülleri
│   ├── database/         # Database lookup
│   ├── dispatch/         # Dispatch/patrol
│   ├── employees/        # Employee management
│   ├── penalties/        # Penalty management
│   └── figma/            # Figma utilities
├── imports/              # Figma-generated components
├── guidelines/           # Design system
└── styles/
    └── globals.css       # CSS variables
```

### Tema Sistemi

#### Light Mode (Default)
```css
--police-red: #FF0000
--police-blue: #3B82F6
--police-green: #22C55E
--police-card-bg: #ffffff
--police-text-primary: #000000
--police-text-secondary: #6B7280
--police-border: #E5E7EB
--police-sidebar-bg: #ffffff
```

#### Dark Mode (.dark class)
```css
--police-red: #FF3333
--police-card-bg: #1F1F1F
--police-text-primary: #FFFFFF
--police-sidebar-bg: #1a1a1a
```

### Tipografi
- **Font Family**: Manrope
- **Weights**: 400, 500, 600, 700, 800
- **Import**: Google Fonts

### Tasarım Tokenları
- **Border Radius**: 0.625rem (base), variants: sm, md, lg, xl
- **Card Shadow**: `0px 0px 20px -5px rgba(0,0,0,0.25)`
- **Card Border Radius**: 18-26px

### Path Aliases (vite.config.ts)
```typescript
@ → ./src
```

---

## MEVCUT MODÜLLER

1. **Dashboard** - İstatistikler, chat, duyurular, alerts
2. **Database** - Vatandaş/araç/hapishane arama
3. **Dispatch** - Unit/patrol yönetimi, live map
4. **Employees** - Çalışan yönetimi (LSPD/BCSO)
5. **Penalties** - Ceza sistemi (small/medium/large)

---

## KOD PATTERNLARI

### State Management
- React hooks (useState, useEffect)
- Props-based data flow
- No centralized store

### Tab Sistemi
- App state'te tab data
- Dinamik tab açma/kapama
- Son 3 tab gösterimi

### Tema Toggle
- `.dark` class on documentElement
- CSS variable switching

### Component Naming
- Feature-based directories
- Descriptive names: `PenaltyDetailPanel`, `EmployeeCard`

---

## KOMUTLAR

```bash
# Development
npm run dev

# Build
npm run build
```

---

## NOTLAR

- Mock data kullanılıyor (backend entegrasyonu yok)
- Figma Design to Code export (v1.0.0)
- Full dark mode desteği
- Radix UI ile accessibility sağlanmış
