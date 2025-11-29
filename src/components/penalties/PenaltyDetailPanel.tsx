import { useState, useEffect, useRef } from 'react';
import { Pencil, Check, AlertCircle } from 'lucide-react';
import svgPaths from '../../imports/svg-p3uhvb20pc';
import RichTextEditor from './RichTextEditor';

export interface PenaltyDetailData {
  id: string;
  name: string;
  code: string;
  description: string;
  duration?: {
    value: string;
    unit: string;
  } | null;
  cost?: {
    value: string;
    currency: string;
  } | null;
}

interface PenaltyDetailPanelProps {
  penaltyId: string;
  initialData: PenaltyDetailData;
  onSave?: (data: PenaltyDetailData) => Promise<void>;
  onClose?: () => void;
}

interface VariableBoxProps {
  label: string;
  value: string;
  enabled: boolean;
  onToggle: () => void;
  onChangeClick: () => void;
  onConfirmClick: () => void;
}

function ExclamationIcon() {
  return (
    <svg width="67" height="67" viewBox="0 0 67 67" fill="none">
      <g clipPath="url(#clip0_25_726)">
        <path d={svgPaths.p3641dc00} fill="#0038FF" />
      </g>
      <defs>
        <clipPath id="clip0_25_726">
          <rect fill="white" height="67" width="67" />
        </clipPath>
      </defs>
    </svg>
  );
}

function VariableBox({
  label,
  value,
  enabled,
  onToggle,
  onChangeClick,
  onConfirmClick,
}: VariableBoxProps) {
  return (
    <div
      className="border-2 border-dashed border-[#a5a5a5] rounded-lg p-4 transition-all duration-200"
      style={{ opacity: enabled ? 1 : 0.4 }}
    >
      <div className="flex flex-col gap-3">
        {/* Label + Toggle */}
        <div className="flex justify-between items-center">
          <h3
            className="font-['Manrope',sans-serif] text-black"
            style={{
              fontSize: '20px',
              fontWeight: 700,
              letterSpacing: '-1px',
            }}
          >
            {label}
          </h3>
          <button
            onClick={onToggle}
            className="text-xs text-gray-500 hover:text-red-500 transition-colors w-4 h-4 flex items-center justify-center"
            aria-label="Toggle variable"
          >
            ✕
          </button>
        </div>

        {/* Value Display */}
        <div className="text-center">
          <p
            className="font-['Manrope',sans-serif] text-black"
            style={{
              fontSize: '32px',
              fontWeight: 800,
              letterSpacing: '-1.6px',
              lineHeight: '37px',
            }}
          >
            {value}
          </p>
        </div>

        {/* Buttons Row */}
        <div className="flex gap-2 justify-center">
          <button
            onClick={onChangeClick}
            disabled={!enabled}
            className="px-4 py-2 font-['Manrope',sans-serif] bg-white border border-solid border-white rounded-sm transition-opacity disabled:opacity-50 disabled:cursor-not-allowed hover:opacity-80"
            style={{
              fontSize: '14px',
              fontWeight: 700,
              color: '#000000',
              letterSpacing: '-0.7px',
            }}
          >
            Değiştir
          </button>
          <button
            onClick={onConfirmClick}
            disabled={!enabled}
            className="px-4 py-2 font-['Manrope',sans-serif] border border-solid border-white rounded-sm transition-opacity disabled:opacity-30 disabled:cursor-not-allowed"
            style={{
              fontSize: '14px',
              fontWeight: 700,
              color: '#000000',
              letterSpacing: '-0.7px',
              background: 'rgba(74, 222, 128, 0.4)',
              opacity: 0.5,
            }}
            onMouseEnter={(e) => {
              if (enabled) e.currentTarget.style.opacity = '0.7';
            }}
            onMouseLeave={(e) => {
              if (enabled) e.currentTarget.style.opacity = '0.5';
            }}
          >
            Onayla
          </button>
        </div>
      </div>
    </div>
  );
}

export default function PenaltyDetailPanel({
  penaltyId,
  initialData,
  onSave,
  onClose,
}: PenaltyDetailPanelProps) {
  const [penaltyName, setPenaltyName] = useState(initialData.name);
  const [description, setDescription] = useState(initialData.description);
  const [penaltyCode, setPenaltyCode] = useState(initialData.code);
  const [codeEditMode, setCodeEditMode] = useState(false);
  const [tempCode, setTempCode] = useState(penaltyCode);
  const codeInputRef = useRef<HTMLInputElement>(null);

  const [duration, setDuration] = useState({
    value: initialData.duration?.value || '1 Gün',
    enabled: initialData.duration ? true : false,
  });

  const [cost, setCost] = useState({
    value: initialData.cost?.value || '100$',
    enabled: initialData.cost ? true : false,
  });

  const [hasChanges, setHasChanges] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  // Change detection
  useEffect(() => {
    const dataChanged =
      penaltyName !== initialData.name ||
      description !== initialData.description ||
      penaltyCode !== initialData.code ||
      duration.value !== (initialData.duration?.value || '1 Gün') ||
      duration.enabled !== (initialData.duration ? true : false) ||
      cost.value !== (initialData.cost?.value || '100$') ||
      cost.enabled !== (initialData.cost ? true : false);

    setHasChanges(dataChanged);
  }, [penaltyName, description, penaltyCode, duration, cost, initialData]);

  // Code edit handlers
  const handleCodeEditToggle = () => {
    setCodeEditMode(true);
    setTempCode(penaltyCode);
    setTimeout(() => codeInputRef.current?.focus(), 0);
  };

  const handleSaveCode = () => {
    setPenaltyCode(tempCode);
    setCodeEditMode(false);
  };

  const handleCancelCode = () => {
    setTempCode(penaltyCode);
    setCodeEditMode(false);
  };

  // Variable toggle handlers
  const handleToggleDuration = () => {
    if (duration.enabled && !cost.enabled) {
      alert('En az bir değişken aktif olmalıdır');
      return;
    }
    setDuration({ ...duration, enabled: !duration.enabled });
  };

  const handleToggleCost = () => {
    if (cost.enabled && !duration.enabled) {
      alert('En az bir değişken aktif olmalıdır');
      return;
    }
    setCost({ ...cost, enabled: !cost.enabled });
  };

  // Save handler
  const handleSave = async () => {
    // Validation
    if (!penaltyName.trim()) {
      alert('Ceza adı boş olamaz');
      return;
    }

    if (!duration.enabled && !cost.enabled) {
      alert('En az bir değişken (Ceza Süresi veya Para Cezası) aktif olmalıdır');
      return;
    }

    setIsSaving(true);

    try {
      const updatePayload: PenaltyDetailData = {
        id: penaltyId,
        name: penaltyName,
        code: penaltyCode,
        description,
        duration: duration.enabled ? { value: duration.value, unit: 'Gün' } : null,
        cost: cost.enabled ? { value: cost.value, currency: '$' } : null,
      };

      if (onSave) {
        await onSave(updatePayload);
      }

      setHasChanges(false);
      console.log('Saved successfully:', updatePayload);
    } catch (error) {
      console.error('Save error:', error);
      alert(`Hata: ${error}`);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div
      className="bg-white rounded-[18px] p-4 h-full overflow-y-auto"
      style={{
        boxShadow: '0px 0px 20px -5px rgba(0,0,0,0.25)',
      }}
    >
      {/* Header Section */}
      <div className="flex items-start justify-between mb-6">
        {/* Icon + Title */}
        <div className="flex items-center gap-4">
          <div
            className="flex-shrink-0 rounded-lg flex items-center justify-center"
            style={{
              width: '67px',
              height: '67px',
              borderRadius: '8px',
              background: '#0038FF',
            }}
          >
            <AlertCircle className="text-white" size={40} strokeWidth={3} />
          </div>
          <h1
            className="font-['Manrope',sans-serif] text-black"
            style={{
              fontSize: '28px',
              fontWeight: 800,
              letterSpacing: '-1.4px',
              lineHeight: '27px',
            }}
          >
            {penaltyName}
          </h1>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col gap-[3px] items-end">
          {/* Edit Button */}
          <button
            onClick={handleCodeEditToggle}
            className="p-1 border border-solid border-black rounded-sm bg-[#ebebeb] hover:opacity-80 transition-opacity"
            style={{ width: '20px', height: '20px' }}
            aria-label="Edit penalty code"
          >
            <Pencil className="w-3 h-3 text-black" />
          </button>

          {/* Code Badge or Input */}
          {codeEditMode ? (
            <input
              ref={codeInputRef}
              type="text"
              value={tempCode}
              onChange={(e) => setTempCode(e.target.value.toUpperCase())}
              onBlur={handleSaveCode}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleSaveCode();
                if (e.key === 'Escape') handleCancelCode();
              }}
              className="px-2 py-1 rounded-sm border border-solid border-[#e0e0e0] bg-white text-black font-['Manrope',sans-serif] font-bold text-xs focus:outline-none focus:border-[#0038ff] focus:ring-2 focus:ring-[#0038ff]/20"
              placeholder="Ceza Kodu"
              style={{ width: '90px', height: '20px' }}
            />
          ) : (
            <button
              onClick={handleCodeEditToggle}
              className="px-2 py-1 rounded-sm font-['Manrope',sans-serif] font-bold border-2 border-dashed border-[#2fcc59] hover:opacity-90 transition-opacity"
              style={{
                fontSize: '12px',
                background: 'rgba(74, 222, 128, 0.6)',
                color: '#000000',
                letterSpacing: '-0.6px',
                height: '20px',
                lineHeight: '0',
              }}
            >
              {penaltyCode}
            </button>
          )}

          {/* Save Button */}
          <button
            disabled={!hasChanges || isSaving}
            onClick={handleSave}
            className={`p-1 border border-solid border-black rounded-sm transition-all ${
              hasChanges && !isSaving
                ? 'bg-[#4ade80] text-black cursor-pointer hover:opacity-90'
                : 'bg-[#e8e8e8] text-gray-400 opacity-50 cursor-not-allowed'
            }`}
            style={{ width: '20px', height: '20px' }}
            aria-label="Save changes"
          >
            <Check className="w-3 h-3" />
          </button>
        </div>
      </div>

      {/* Form Section */}
      <div className="flex flex-col gap-5">
        {/* Ceza İsmi */}
        <div className="flex flex-col gap-2">
          <label
            className="font-['Manrope',sans-serif] uppercase"
            style={{
              fontSize: '12px',
              fontWeight: 500,
              color: '#a5a5a5',
              letterSpacing: '-0.6px',
            }}
          >
            Ceza İsmi
          </label>
          <input
            type="text"
            value={penaltyName}
            onChange={(e) => setPenaltyName(e.target.value)}
            placeholder="Ceza adını gir"
            className="px-3 py-2.5 border border-solid border-[#e0e0e0] rounded-md bg-white text-black font-['Manrope',sans-serif] font-normal focus:outline-none focus:border-[#0038ff] focus:ring-2 focus:ring-[#0038ff]/20"
            style={{ fontSize: '16px' }}
          />
        </div>

        {/* Ceza Açıklaması */}
        <div className="flex flex-col gap-2">
          <label
            className="font-['Manrope',sans-serif] uppercase"
            style={{
              fontSize: '12px',
              fontWeight: 500,
              color: '#a5a5a5',
              letterSpacing: '-0.6px',
            }}
          >
            Ceza Açıklaması
          </label>
          <RichTextEditor
            value={description}
            onChange={setDescription}
            placeholder="Ceza açıklamasını gir..."
          />
        </div>

        {/* Ceza Değişkenleri */}
        <div className="flex flex-col gap-3">
          <label
            className="font-['Manrope',sans-serif] uppercase"
            style={{
              fontSize: '12px',
              fontWeight: 500,
              color: '#a5a5a5',
              letterSpacing: '-0.6px',
            }}
          >
            Ceza Değişkenleri
          </label>

          <div className="flex flex-col gap-3">
            {/* Ceza Süresi */}
            <VariableBox
              label="Ceza Süresi"
              value={duration.value}
              enabled={duration.enabled}
              onToggle={handleToggleDuration}
              onChangeClick={() => console.log('Change duration')}
              onConfirmClick={() => console.log('Confirm duration')}
            />

            {/* Para Cezası */}
            <VariableBox
              label="Para Cezası"
              value={cost.value}
              enabled={cost.enabled}
              onToggle={handleToggleCost}
              onChangeClick={() => console.log('Change cost')}
              onConfirmClick={() => console.log('Confirm cost')}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
