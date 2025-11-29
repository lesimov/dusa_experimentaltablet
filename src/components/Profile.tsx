import type { UserData } from '../App';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';

interface ProfileProps {
  user: UserData;
}

export default function Profile({ user }: ProfileProps) {
  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase();
  };

  return (
    <div className="bg-[var(--police-card-bg)] rounded-full shadow-lg px-2 py-1.5 flex items-center gap-3" style={{ width: '201px', height: '48px' }}>
      <div className="flex-1 text-left pl-3">
        <p className="font-bold text-[13px] text-[var(--police-text-primary)] tracking-tight leading-none">
          {user.name}
        </p>
        <p className="font-medium text-[10px] text-[var(--police-text-secondary)] tracking-tight leading-none mt-0.5">
          {user.rank}
        </p>
      </div>
      
      <Avatar className="w-10 h-10 border-2 border-[var(--police-border)] flex-shrink-0">
        <AvatarImage src={user.photo} alt={user.name} />
        <AvatarFallback className="bg-gradient-to-br from-orange-300 to-orange-400 text-white font-bold">
          {getInitials(user.name)}
        </AvatarFallback>
      </Avatar>
    </div>
  );
}