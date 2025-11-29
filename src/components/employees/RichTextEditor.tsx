import { useState, useRef, useEffect } from 'react';
import {
  Bold,
  Italic,
  Underline,
  Strikethrough,
  AlignLeft,
  AlignCenter,
  AlignRight,
  List,
  ListOrdered,
} from 'lucide-react';

interface RichTextEditorProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  readonly?: boolean;
  minHeight?: number;
  maxHeight?: number;
  enableToolbar?: boolean;
}

export default function RichTextEditor({
  value,
  onChange,
  placeholder = 'Yazınızı buraya girin...',
  readonly = false,
  minHeight = 200,
  maxHeight = 400,
  enableToolbar = true,
}: RichTextEditorProps) {
  const [content, setContent] = useState(value);
  const editorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setContent(value);
  }, [value]);

  const handleInput = () => {
    if (editorRef.current) {
      const newContent = editorRef.current.innerHTML;
      setContent(newContent);
      onChange(newContent);
    }
  };

  const execCommand = (command: string, value?: string) => {
    document.execCommand(command, false, value);
    editorRef.current?.focus();
  };

  const isCommandActive = (command: string): boolean => {
    return document.queryCommandState(command);
  };

  const ToolbarButton = ({
    command,
    icon: Icon,
    title,
    value,
  }: {
    command: string;
    icon: any;
    title: string;
    value?: string;
  }) => {
    const [isActive, setIsActive] = useState(false);

    useEffect(() => {
      const checkActive = () => setIsActive(isCommandActive(command));
      document.addEventListener('selectionchange', checkActive);
      return () => document.removeEventListener('selectionchange', checkActive);
    }, [command]);

    return (
      <button
        type="button"
        onClick={() => execCommand(command, value)}
        className={`flex items-center justify-center w-8 h-8 rounded border-none transition-all ${
          isActive
            ? 'bg-[#0038ff] text-white'
            : 'bg-transparent text-[#666] hover:bg-[#e5e5e5]'
        }`}
        title={title}
      >
        <Icon size={16} />
      </button>
    );
  };

  return (
    <div className="flex flex-col border border-solid border-[#d9d9d9] rounded-md bg-white overflow-hidden">
      {/* Toolbar */}
      {enableToolbar && !readonly && (
        <div className="flex items-center gap-1 px-2 py-2 bg-[#f9f9f9] border-b border-solid border-[#d9d9d9] flex-wrap">
          <ToolbarButton command="bold" icon={Bold} title="Bold (Ctrl+B)" />
          <ToolbarButton command="italic" icon={Italic} title="Italic (Ctrl+I)" />
          <ToolbarButton
            command="underline"
            icon={Underline}
            title="Underline (Ctrl+U)"
          />
          <ToolbarButton
            command="strikeThrough"
            icon={Strikethrough}
            title="Strikethrough"
          />

          {/* Divider */}
          <div className="w-px h-6 bg-[#e0e0e0] mx-1" />

          <ToolbarButton
            command="justifyLeft"
            icon={AlignLeft}
            title="Align Left"
          />
          <ToolbarButton
            command="justifyCenter"
            icon={AlignCenter}
            title="Align Center"
          />
          <ToolbarButton
            command="justifyRight"
            icon={AlignRight}
            title="Align Right"
          />

          {/* Divider */}
          <div className="w-px h-6 bg-[#e0e0e0] mx-1" />

          <ToolbarButton
            command="insertUnorderedList"
            icon={List}
            title="Bullet List"
          />
          <ToolbarButton
            command="insertOrderedList"
            icon={ListOrdered}
            title="Numbered List"
          />
        </div>
      )}

      {/* Content Area */}
      <div
        ref={editorRef}
        contentEditable={!readonly}
        onInput={handleInput}
        dangerouslySetInnerHTML={{ __html: content }}
        className="outline-none overflow-auto font-['Manrope',sans-serif] break-words"
        style={{
          minHeight: `${minHeight}px`,
          maxHeight: `${maxHeight}px`,
          padding: '12px',
          fontSize: '13px',
          fontWeight: 400,
          lineHeight: '20px',
          color: '#000000',
          caretColor: '#0038ff',
        }}
        data-placeholder={placeholder}
      />

      <style>{`
        [contenteditable]:empty:before {
          content: attr(data-placeholder);
          color: #a5a5a5;
          pointer-events: none;
          display: block;
        }
        
        [contenteditable] {
          word-wrap: break-word;
          white-space: pre-wrap;
        }
        
        [contenteditable] ul,
        [contenteditable] ol {
          padding-left: 24px;
          margin: 8px 0;
        }
        
        [contenteditable] li {
          margin: 4px 0;
        }
        
        [contenteditable] p {
          margin: 4px 0;
        }
      `}</style>
    </div>
  );
}
