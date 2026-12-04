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
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium text-[#64748B] transition hover:bg-slate-100 hover:text-[#14213D] ${className}`}
    >
      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
      <span>{label}</span>
    </button>
  );
};
