import { TrendingUp, TrendingDown } from 'lucide-react';
import { LineChart, Line, ResponsiveContainer, Area, AreaChart } from 'recharts';

// Generate last 7 days data
const generateData = (base: number, trend: 'up' | 'down') => {
  const data = [];
  for (let i = 6; i >= 0; i--) {
    const value = trend === 'up' 
      ? base + Math.random() * 5 - 2 + (6 - i) * 0.5
      : base + Math.random() * 5 - 2 - (6 - i) * 0.5;
    data.push({ value: Math.max(0, value) });
  }
  return data;
};

const stats = [
  {
    title: 'Günlük İşlenen Suçlar',
    value: 31,
    change: '+30',
    trend: 'up' as const,
    color: '#ff0404',
    data: generateData(31, 'up')
  },
  {
    title: 'Günlük Çözülen Vaka Sayısı',
    value: 9,
    change: '+20',
    trend: 'up' as const,
    color: '#4ade80',
    data: generateData(9, 'up')
  },
  {
    title: 'Günlük İşlenen Suçlar',
    value: 31,
    change: '+30',
    trend: 'up' as const,
    color: '#ff0404',
    data: generateData(31, 'up')
  },
];

export default function StatCards() {
  return (
    <div className="grid grid-cols-3 gap-4">
      {stats.map((stat, index) => (
        <div 
          key={index}
          className="bg-white rounded-2xl p-3 shadow-[0px_0px_20px_-5px_rgba(0,0,0,0.25)] flex flex-col justify-between"
          style={{ width: '258px', height: '118px' }}
        >
          {/* Title at top */}
          <p className="text-gray-400 text-[11px] font-medium mb-1">{stat.title}</p>
          
          {/* Value and Chart side by side */}
          <div className="flex items-center gap-2 mb-1">
            <p className="text-[42px] leading-none font-extrabold text-black tracking-tight flex-shrink-0 font-[Manrope]">
              {stat.value}
            </p>
            
            <div className="flex-1 h-[50px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={stat.data}>
                  <defs>
                    <linearGradient id={`gradient-${index}`} x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor={stat.color} stopOpacity={0.3} />
                      <stop offset="100%" stopColor={stat.color} stopOpacity={0.05} />
                    </linearGradient>
                  </defs>
                  <Area 
                    type="monotone" 
                    dataKey="value" 
                    stroke={stat.color}
                    strokeWidth={2.5}
                    fill={`url(#gradient-${index})`}
                    dot={false}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Trend at bottom */}
          <div className="flex items-center gap-1">
            <p className="text-[10px] text-gray-400">
              Düne oranla{' '}
              <span style={{ color: stat.color }} className="font-bold">
                {stat.change}% artış
              </span>
            </p>
            {stat.trend === 'up' ? (
              <TrendingUp 
                className="w-3 h-3" 
                style={{ color: stat.color }}
              />
            ) : (
              <TrendingDown 
                className="w-3 h-3" 
                style={{ color: stat.color }}
              />
            )}
          </div>
        </div>
      ))}
    </div>
  );
}