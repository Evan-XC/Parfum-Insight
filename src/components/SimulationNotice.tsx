import React from 'react';
import { Info } from 'lucide-react';

interface SimulationNoticeProps {
  userSubmissionsCount?: number;
  className?: string;
  compact?: boolean;
}

export const SimulationNotice: React.FC<SimulationNoticeProps> = ({
  userSubmissionsCount = 0,
  className = '',
  compact = false,
}) => {
  return (
    <div
      className={`flex items-start gap-2.5 rounded-xl bg-[#F5F2FB] border border-[#E5DDF7] px-3.5 py-2.5 text-xs text-[#4A435C] ${className}`}
    >
      <Info className="w-4 h-4 text-[#6D4FC2] shrink-0 mt-0.5" aria-hidden="true" />
      <p className="leading-relaxed">
        <span className="font-semibold text-[#121116]">Data Simulasi Demonstrasi</span>
        {' · '}
        {compact
          ? 'Angka yang ditampilkan merupakan data simulasi riset, bukan hasil survei lapangan nyata.'
          : 'Dataset dasar yang ditampilkan merupakan data simulasi untuk demonstrasi model riset, bukan hasil survei lapangan nyata.'}
        {userSubmissionsCount > 0 && (
          <span className="text-[#5B3EB0] font-medium">
            {' '}
            Termasuk {userSubmissionsCount} jawaban kuesioner yang baru Anda kirimkan.
          </span>
        )}
      </p>
    </div>
  );
};
