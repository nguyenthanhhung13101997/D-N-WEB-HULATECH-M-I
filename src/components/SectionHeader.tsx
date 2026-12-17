import React from 'react';

interface SectionHeaderProps {
  title: string;
  actionLabel?: string;
  onAction?: () => void;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  title,
  actionLabel,
  onAction,
}) => {
  return (
    <div className="relative mb-4 border-b border-slate-200 bg-white rounded-t-lg overflow-hidden">
      <div className="flex items-center justify-between gap-4 pr-4">
        <div className="flex items-center min-w-0">
          <div className="hlt-section-tab bg-[#DC0A0A] text-white pl-5 pr-10 py-2.5 shrink-0">
            <h2 className="text-sm sm:text-[15px] font-extrabold tracking-wide uppercase whitespace-nowrap">
              {title}
            </h2>
          </div>
          {/* Subtle circuit-line geometric motif matching VTX's signature header in Hulatech crimson */}
          <svg
            width="130"
            height="32"
            viewBox="0 0 130 32"
            fill="none"
            className="hidden sm:block -ml-3 shrink-0 text-[#DC0A0A]"
            aria-hidden="true"
          >
            <path d="M0 24 L26 24 L38 12 L116 12" stroke="currentColor" strokeWidth="1.25" strokeOpacity="0.45" />
            <circle cx="118" cy="12" r="2.5" fill="currentColor" fillOpacity="0.6" />
            <path d="M12 24 L58 24 L66 19 L92 19" stroke="currentColor" strokeWidth="1" strokeOpacity="0.3" />
            <circle cx="94" cy="19" r="2" fill="currentColor" fillOpacity="0.4" />
          </svg>
        </div>

        {actionLabel && onAction && (
          <button
            type="button"
            onClick={onAction}
            className="text-xs sm:text-[13px] font-semibold text-[#DC0A0A] hover:text-[#8F0007] whitespace-nowrap shrink-0 cursor-pointer"
          >
            {actionLabel}
          </button>
        )}
      </div>
      {/* Fine crimson top-rail accent */}
      <div className="h-[2px] w-full bg-gradient-to-r from-[#DC0A0A] via-[#DC0A0A]/35 to-transparent" />
    </div>
  );
};
