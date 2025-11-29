import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogClose } from './dialog';
import { Button } from './button';

interface NoteCardProps {
  title: string;
  content: string;
  date: string;
  isPinned?: boolean;
  fullContent?: string;
  onDelete?: () => void;
}

/**
 * NoteCard - Reusable note card component with Figma design
 * Size: 129px × 100px
 * Features: Pin badge, date, preview content, click to expand
 */
export default function NoteCard({ 
  title, 
  content, 
  date, 
  isPinned = false, 
  fullContent,
  onDelete 
}: NoteCardProps) {
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setIsDialogOpen(true)}
        className="bg-white dark:bg-gray-800 rounded-[6px] shadow-[0px_0px_20px_-5px_rgba(0,0,0,0.25)] overflow-hidden flex-shrink-0 flex flex-col relative hover:shadow-lg transition-shadow cursor-pointer border border-[#ebebeb]"
        style={{ width: '129px', height: '100px' }}
      >
        {/* Pin Badge - Top Right */}
        {isPinned && (
          <div className="absolute top-2 right-2 bg-yellow-500 rounded-full size-[16px] flex items-center justify-center z-10">
            <svg className="block size-[10px]" fill="none" preserveAspectRatio="none" viewBox="0 0 6 6">
              <g clipPath="url(#clip0_pin)">
                <path d="M0.6925 5.1325L2.195 3.4525L2.5475 3.805L0.8675 5.3075L0.6925 5.1325Z" fill="black" />
                <path d="M3.12244 4.69L0.999941 2.5675C1.13881 2.42795 1.30403 2.31741 1.48601 2.2423C1.66798 2.1672 1.86308 2.12902 2.05994 2.13C2.18846 2.12939 2.31641 2.14707 2.43994 2.1825L3.31494 1.315C3.27984 1.24504 3.26766 1.1658 3.28014 1.08853C3.29263 1.01126 3.32913 0.939884 3.38448 0.884537C3.43983 0.82919 3.5112 0.792684 3.58847 0.780202C3.66574 0.767719 3.74498 0.779895 3.81494 0.815C3.85432 0.832105 3.88999 0.856732 3.91994 0.8875L4.80244 1.77C4.83321 1.79995 4.85784 1.83562 4.87494 1.875C4.91005 1.94496 4.92222 2.0242 4.90974 2.10147C4.89726 2.17874 4.86075 2.25012 4.8054 2.30546C4.75006 2.36081 4.67868 2.39732 4.60141 2.4098C4.52414 2.42228 4.4449 2.41011 4.37494 2.375L3.50744 3.25C3.54359 3.37595 3.56127 3.50647 3.55994 3.6375C3.55993 3.8331 3.52127 4.02678 3.44619 4.2074C3.37111 4.38802 3.26109 4.55202 3.12244 4.69Z" stroke="black" strokeMiterlimit="10" strokeWidth="0.5" />
              </g>
              <defs>
                <clipPath id="clip0_pin">
                  <rect fill="white" height="6" width="6" />
                </clipPath>
              </defs>
            </svg>
          </div>
        )}

        {/* Date - Left Side */}
        <div className="absolute left-2 top-[8px] flex items-center justify-center">
          <p className="font-['Manrope',sans-serif] font-bold text-[7px] text-black dark:text-white tracking-[-0.35px] leading-[10px]">
            {date}
          </p>
        </div>

        {/* Content Area */}
        <div className="flex-1 flex flex-col justify-center px-8 py-3">
          {/* Note Title */}
          <h4 className="font-['Manrope',sans-serif] font-bold text-black dark:text-white mb-1.5 text-center" style={{ fontSize: '12px', lineHeight: '1.2', letterSpacing: '-0.6px' }}>
            {title}
          </h4>
          
          {/* Note Content */}
          <p className="font-['Manrope',sans-serif] font-normal text-center text-black dark:text-gray-300" style={{ 
            fontSize: '10px',
            lineHeight: '12px',
            letterSpacing: '-0.5px',
            display: '-webkit-box',
            WebkitLineClamp: 3,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden'
          }}>
            {content}
          </p>
        </div>
      </button>

      {/* Note Detail Dialog */}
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
                {title}
              </DialogTitle>
            </DialogHeader>
            
            <div className="mt-4 mb-6">
              <p className="text-sm text-[var(--police-text-primary)] leading-relaxed">
                {fullContent || content}
              </p>
            </div>

            {onDelete && (
              <Button
                onClick={() => {
                  onDelete();
                  setIsDialogOpen(false);
                }}
                className="w-full bg-[#FF6B6B] hover:bg-[#FF5252] text-white font-bold py-3 rounded-lg transition-colors"
              >
                Bu Notu Sil
              </Button>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
