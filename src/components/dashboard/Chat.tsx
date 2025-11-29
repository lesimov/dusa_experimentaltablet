import { useState } from 'react';
import { Plus, Send, File, Image, Users } from 'lucide-react';
import { Avatar, AvatarFallback } from '../ui/avatar';
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover';
import { Input } from '../ui/input';
import { Button } from '../ui/button';

interface Message {
  id: number;
  text: string;
  sender: 'user' | 'other';
  senderName: string;
  timestamp: Date;
}

export default function Chat() {
  const [messages, setMessages] = useState<Message[]>([
    { id: 1, text: 'Selamlar arkadaşlar...', sender: 'other', senderName: 'John Doe', timestamp: new Date() },
    { id: 2, text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam in quam ante. Donec rhoncus, ante ut ultricies laoreet, lorem quam suscipit elit, nec efficitur felis augue vel risus. Pellentesque volutpat sagittis faucibus. Fusce ullamcorper consequat mauris vel tempor. Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus.', sender: 'user', senderName: 'You', timestamp: new Date() },
    { id: 3, text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam in quam ante. Donec rhoncus, ante ut ultricies laoreet, lorem quam suscipit elit,', sender: 'user', senderName: 'You', timestamp: new Date() },
    { id: 4, text: 'Selam arkadaşlarrrrr...!!!!', sender: 'other', senderName: 'Jane Smith', timestamp: new Date() },
  ]);
  const [newMessage, setNewMessage] = useState('');

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      setMessages([...messages, {
        id: messages.length + 1,
        text: newMessage,
        sender: 'user',
        senderName: 'You',
        timestamp: new Date()
      }]);
      setNewMessage('');
    }
  };

  return (
    <div className="bg-[var(--police-card-bg)] rounded-2xl flex flex-col pb-4" style={{ width: '413px', height: '540px', boxShadow: '0px 0px 20px -5px var(--police-card-shadow)' }}>
      {/* Messages */}
      <div className="flex-1 p-4 space-y-3 overflow-y-auto min-h-0 scrollbar-hidden">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex gap-2 ${message.sender === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
          >
            <Avatar className={`w-10 h-10 flex-shrink-0 border-2 ${
              message.sender === 'user' 
                ? 'border-[var(--police-blue)]' 
                : 'border-[var(--police-green)]'
            }`}>
              <AvatarFallback style={{
                background: message.sender === 'user' ? 'var(--police-blue)' : 'var(--police-green)'
              }} className="text-white">
                {message.senderName[0]}
              </AvatarFallback>
            </Avatar>

            <div className={`max-w-[70%] ${message.sender === 'user' ? 'items-end' : 'items-start'} flex flex-col gap-1`}>
              <div
                className={`rounded-lg px-3 py-2 text-white ${
                  message.sender === 'user'
                    ? 'rounded-tr-none'
                    : 'rounded-tl-none'
                }`}
                style={{
                  background: message.sender === 'user' ? 'var(--police-blue)' : 'var(--police-green)'
                }}
              >
                <p className="text-xs font-semibold leading-relaxed">{message.text}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Input Area */}
      <div className="p-4 border-t flex-shrink-0">
        <div className="flex gap-2 items-center">
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="w-8 h-8 rounded-full border-2 flex-shrink-0"
                style={{
                  borderColor: 'var(--police-blue)',
                  color: 'var(--police-blue)'
                }}
              >
                <Plus className="w-4 h-4" />
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-40 p-2" side="top">
              <div className="space-y-1">
                <Button variant="ghost" size="sm" className="w-full justify-start gap-2">
                  <File className="w-4 h-4" />
                  <span className="text-xs">File</span>
                </Button>
                <Button variant="ghost" size="sm" className="w-full justify-start gap-2">
                  <Image className="w-4 h-4" />
                  <span className="text-xs">Photos</span>
                </Button>
                <Button variant="ghost" size="sm" className="w-full justify-start gap-2">
                  <Users className="w-4 h-4" />
                  <span className="text-xs">People</span>
                </Button>
              </div>
            </PopoverContent>
          </Popover>
          
          <Input
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
            placeholder="Mesaj yazın..."
            className="flex-1 rounded-full border-gray-200 shadow-[0px_0px_20px_-5px_rgba(0,0,0,0.25)]"
          />
          <Button
            onClick={handleSendMessage}
            size="icon"
            className="rounded-full w-10 h-10 flex-shrink-0 text-white"
            style={{
              background: 'var(--police-blue)'
            }}
            onMouseEnter={(e) => e.currentTarget.style.background = 'var(--police-blue-dark)'}
            onMouseLeave={(e) => e.currentTarget.style.background = 'var(--police-blue)'}
          >
            <Send className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}