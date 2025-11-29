import { useState } from 'react';
import { AlertCircle, ChevronRight, Plus, ExternalLink } from 'lucide-react';
import { Button } from '../ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Badge } from '../ui/badge';
import { toast } from 'sonner';

type Priority = 'high' | 'medium' | 'low';

interface Announcement {
  id: number;
  title: string;
  content: string;
  priority: Priority;
  createdAt: Date;
  createdBy: string;
}

const priorityColors: Record<Priority, { bg: string; border: string; text: string }> = {
  high: { bg: 'bg-red-50', border: 'border-red-300', text: 'bg-red-600' },
  medium: { bg: 'bg-yellow-50', border: 'border-yellow-300', text: 'bg-yellow-500' },
  low: { bg: 'bg-green-50', border: 'border-green-300', text: 'bg-green-400' },
};

interface AnnouncementsProps {
  userRank: number;
}

export default function Announcements({ userRank }: AnnouncementsProps) {
  const [announcements, setAnnouncements] = useState<Announcement[]>([
    { id: 1, title: 'Oyuna gelen güncellemer...', content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam in quam ante.', priority: 'high', createdAt: new Date(), createdBy: 'Admin' },
    { id: 2, title: 'Davranış kuralları hakkında...', content: 'Davranış kuralları güncellenmiştir. Lütfen okuyunuz.', priority: 'medium', createdAt: new Date(), createdBy: 'Moderator' },
    { id: 3, title: 'Güncelleme detayları hakkında...', content: 'Yeni özellikler eklendi.', priority: 'low', createdAt: new Date(), createdBy: 'Developer' },
    { id: 4, title: 'Yarın gelecek olan güncelleme...', content: 'Yarın büyük bir güncelleme gelecektir.', priority: 'high', createdAt: new Date(), createdBy: 'Admin' },
  ]);

  const [selectedAnnouncement, setSelectedAnnouncement] = useState<Announcement | null>(null);
  const [showAllDialog, setShowAllDialog] = useState(false);
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterPriority, setFilterPriority] = useState<Priority | 'all'>('all');

  const [newAnnouncement, setNewAnnouncement] = useState({
    title: '',
    content: '',
    priority: 'medium' as Priority
  });

  const minRankRequired = 3;
  const canAddAnnouncements = userRank >= minRankRequired;

  const handleAddAnnouncement = () => {
    if (!newAnnouncement.title || !newAnnouncement.content) {
      toast.error('Lütfen tüm alanları doldurun');
      return;
    }

    const announcement: Announcement = {
      id: announcements.length + 1,
      ...newAnnouncement,
      createdAt: new Date(),
      createdBy: 'Current User'
    };

    setAnnouncements([announcement, ...announcements]);
    setNewAnnouncement({ title: '', content: '', priority: 'medium' });
    setShowAddDialog(false);
    toast.success('Duyuru eklendi');
  };

  const filteredAnnouncements = announcements.filter(a => {
    const matchesSearch = a.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesPriority = filterPriority === 'all' || a.priority === filterPriority;
    return matchesSearch && matchesPriority;
  });

  const visibleAnnouncements = announcements.slice(0, 4);

  return (
    <div className="bg-[var(--police-card-bg)] rounded-2xl p-4 flex flex-col" style={{ width: '413px', height: '260px', boxShadow: '0px 0px 20px -5px var(--police-card-shadow)' }}>
      {/* Header */}
      <div className="flex items-center justify-between mb-4 flex-shrink-0">
        <div className="flex items-center gap-2">
          <AlertCircle className="w-6 h-6 rotate-[-15deg]" />
          <h2 className="text-xl font-extrabold tracking-tight">Duyurular</h2>
        </div>

        {canAddAnnouncements && (
          <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
            <DialogTrigger asChild>
              <Button
                size="sm"
                variant="outline"
                className="gap-1 border-green-600 text-green-600 hover:bg-green-50 rounded-md"
              >
                <Plus className="w-3 h-3" />
                <span className="text-xs font-semibold">Ekle</span>
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Yeni Duyuru Ekle</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <Input
                  placeholder="Başlık"
                  value={newAnnouncement.title}
                  onChange={(e) => setNewAnnouncement({ ...newAnnouncement, title: e.target.value })}
                />
                <Textarea
                  placeholder="İçerik"
                  value={newAnnouncement.content}
                  onChange={(e) => setNewAnnouncement({ ...newAnnouncement, content: e.target.value })}
                  rows={5}
                />
                <Select
                  value={newAnnouncement.priority}
                  onValueChange={(value: Priority) => setNewAnnouncement({ ...newAnnouncement, priority: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="high">Yüksek Öncelik</SelectItem>
                    <SelectItem value="medium">Orta Öncelik</SelectItem>
                    <SelectItem value="low">Düşük Öncelik</SelectItem>
                  </SelectContent>
                </Select>
                <Button onClick={handleAddAnnouncement} className="w-full">
                  Ekle
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        )}
      </div>

      {/* Announcements List */}
      <div className="space-y-2 mb-4 flex-1 overflow-y-auto overflow-hidden min-h-0 scrollbar-hidden">
        {visibleAnnouncements.map((announcement) => (
          <Dialog key={announcement.id}>
            <DialogTrigger asChild>
              <button
                onClick={() => setSelectedAnnouncement(announcement)}
                className={`w-full p-3 rounded-lg border ${priorityColors[announcement.priority].bg} ${priorityColors[announcement.priority].border} text-left hover:shadow-md transition-shadow`}
              >
                <div className="flex items-start gap-2">
                  <div className={`${priorityColors[announcement.priority].text} text-white px-2 py-1 rounded-md text-xs font-bold flex-shrink-0`}>
                    Duyuru
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm truncate">{announcement.title}</p>
                  </div>
                  <ChevronRight className="w-4 h-4 flex-shrink-0" />
                </div>
              </button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  <Badge className={priorityColors[announcement.priority].text}>
                    {announcement.priority === 'high' ? 'Yüksek' : announcement.priority === 'medium' ? 'Orta' : 'Düşük'}
                  </Badge>
                  {announcement.title}
                </DialogTitle>
              </DialogHeader>
              <div className="space-y-2">
                <p className="text-sm text-gray-700">{announcement.content}</p>
                <p className="text-xs text-gray-500">
                  {announcement.createdBy} • {announcement.createdAt.toLocaleDateString('tr-TR')}
                </p>
              </div>
            </DialogContent>
          </Dialog>
        ))}
      </div>

      {/* See All Button */}
      <Dialog open={showAllDialog} onOpenChange={setShowAllDialog}>
        <DialogTrigger asChild>
          <Button
            variant="outline"
            size="sm"
            className="w-full gap-2 border-green-600 text-green-600 hover:bg-green-50 rounded-md flex-shrink-0"
          >
            <span className="text-xs font-semibold">Tümünü Gör</span>
            <ExternalLink className="w-3 h-3" />
          </Button>
        </DialogTrigger>
        <DialogContent className="max-w-2xl max-h-[600px]">
          <DialogHeader>
            <DialogTitle>Tüm Duyurular</DialogTitle>
          </DialogHeader>
          
          {/* Filters */}
          <div className="flex gap-2">
            <Input
              placeholder="Ara..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1"
            />
            <Select value={filterPriority} onValueChange={(v: any) => setFilterPriority(v)}>
              <SelectTrigger className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tümü</SelectItem>
                <SelectItem value="high">Yüksek</SelectItem>
                <SelectItem value="medium">Orta</SelectItem>
                <SelectItem value="low">Düşük</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* All Announcements */}
          <div className="space-y-2 overflow-y-auto max-h-[400px]">
            {filteredAnnouncements.map((announcement) => (
              <div
                key={announcement.id}
                className={`p-4 rounded-lg border ${priorityColors[announcement.priority].bg} ${priorityColors[announcement.priority].border}`}
              >
                <div className="flex items-start gap-2 mb-2">
                  <Badge className={priorityColors[announcement.priority].text}>
                    Duyuru
                  </Badge>
                  <h3 className="font-semibold flex-1">{announcement.title}</h3>
                </div>
                <p className="text-sm text-gray-700 mb-2">{announcement.content}</p>
                <p className="text-xs text-gray-500">
                  {announcement.createdBy} • {announcement.createdAt.toLocaleDateString('tr-TR')}
                </p>
              </div>
            ))}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}