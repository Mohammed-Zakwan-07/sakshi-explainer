import React from 'react';
import { RotateCcw } from 'lucide-react';

interface ReplayControlsProps {
  onReplay: () => void;
  label?: string;
  className?: string;
}

export const ReplayControls: React.FC<ReplayControlsProps> = ({
  onReplay,
  label = 'Replay',
  className = '',
}) => {
  return (
    <button
      type="button"
      onClick={onReplay}
      aria-label={label}
      className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-medium text-[#14213D] shadow-2xs transition hover:border-[#2563EB] hover:bg-[#EFF6FF]/60 hover:text-[#2563EB] ${className}`}
    >
      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
      <span>{label}</span>
    </button>
  );
};
