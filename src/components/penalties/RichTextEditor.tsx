import { useState } from 'react';
import {
  Bold,
  Italic,
  Underline,
  Type,
  AlignLeft,
  AlignCenter,
  AlignRight,
  AlignJustify,
  List,
  ListOrdered,
  IndentIncrease,
  IndentDecrease,
} from 'lucide-react';

interface RichTextEditorProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export default function RichTextEditor({
  value,
  onChange,
  placeholder = 'Ceza açıklaması...',
}: RichTextEditorProps) {
  const [focused, setFocused] = useState(false);

  const handleTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    onChange(e.target.value);
  };

  return (
    <div
      className={`border border-solid rounded-md overflow-hidden transition-all ${
        focused ? 'border-[#0038ff] ring-2 ring-[#0038ff]/20' : 'border-[#e0e0e0]'
      }`}
    >
      {/* Toolbar */}
      <div
        className="bg-white border-b border-solid border-[#e0e0e0] px-3 py-1 flex items-center gap-3"
        style={{ height: '26px' }}
      >
        {/* Text formatting */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            className="p-0.5 hover:bg-[#f5f5f5] rounded transition-colors"
            aria-label="Bold"
          >
            <Bold size={12} className="text-black" />
          </button>
          <button
            type="button"
            className="p-0.5 hover:bg-[#f5f5f5] rounded transition-colors"
            aria-label="Italic"
          >
            <Italic size={12} className="text-black" />
          </button>
          <button
            type="button"
            className="p-0.5 hover:bg-[#f5f5f5] rounded transition-colors"
            aria-label="Underline"
          >
            <Underline size={12} className="text-black" />
          </button>
          <button
            type="button"
            className="p-0.5 hover:bg-[#f5f5f5] rounded transition-colors"
            aria-label="Text color"
          >
            <Type size={12} className="text-black" />
          </button>
        </div>

        <div className="w-px h-3 bg-[#e0e0e0]" />

        {/* Alignment */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            className="p-0.5 hover:bg-[#f5f5f5] rounded transition-colors"
            aria-label="Align left"
          >
            <AlignLeft size={12} className="text-black" />
          </button>
          <button
            type="button"
            className="p-0.5 hover:bg-[#f5f5f5] rounded transition-colors"
            aria-label="Align center"
          >
            <AlignCenter size={12} className="text-black" />
          </button>
          <button
            type="button"
            className="p-0.5 hover:bg-[#f5f5f5] rounded transition-colors"
            aria-label="Align right"
          >
            <AlignRight size={12} className="text-black" />
          </button>
          <button
            type="button"
            className="p-0.5 hover:bg-[#f5f5f5] rounded transition-colors"
            aria-label="Justify"
          >
            <AlignJustify size={12} className="text-black" />
          </button>
        </div>

        <div className="w-px h-3 bg-[#e0e0e0]" />

        {/* Lists */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            className="p-0.5 hover:bg-[#f5f5f5] rounded transition-colors"
            aria-label="Unordered list"
          >
            <List size={12} className="text-black" />
          </button>
          <button
            type="button"
            className="p-0.5 hover:bg-[#f5f5f5] rounded transition-colors"
            aria-label="Ordered list"
          >
            <ListOrdered size={12} className="text-black" />
          </button>
          <button
            type="button"
            className="p-0.5 hover:bg-[#f5f5f5] rounded transition-colors"
            aria-label="Indent"
          >
            <IndentIncrease size={12} className="text-black" />
          </button>
          <button
            type="button"
            className="p-0.5 hover:bg-[#f5f5f5] rounded transition-colors"
            aria-label="Outdent"
          >
            <IndentDecrease size={12} className="text-black" />
          </button>
        </div>
      </div>

      {/* Editor Area */}
      <textarea
        value={value}
        onChange={handleTextChange}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        placeholder={placeholder}
        className="w-full p-3 bg-white font-['Manrope',sans-serif] font-normal text-black placeholder:text-[#999999] resize-none focus:outline-none"
        style={{
          fontSize: '14px',
          lineHeight: '1.6',
          height: '180px',
        }}
      />
    </div>
  );
}
