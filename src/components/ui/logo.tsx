import React from "react";

interface LogoProps {
  compact?: boolean;
  className?: string;
}

export function LifeBridgeLogo({ compact = false, className = "" }: LogoProps) {
  return (
    <div className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg
        width="34"
        height="34"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect width="36" height="36" rx="10" fill="#193B68" />
        {/* Bridge arch */}
        <path
          d="M7 23C9.8 15.5 13.8 12.5 18 12.5C22.2 12.5 26.2 15.5 29 23"
          stroke="#FFFFFF"
          strokeWidth="2.3"
          strokeLinecap="round"
        />
        {/* Deck line */}
        <path
          d="M6.5 23H29.5"
          stroke="#159B91"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        {/* Network nodes */}
        <circle cx="18" cy="12.5" r="2.6" fill="#3678E8" stroke="#FFFFFF" strokeWidth="1.4" />
        <circle cx="9.5" cy="23" r="2.2" fill="#159B91" stroke="#FFFFFF" strokeWidth="1.2" />
        <circle cx="26.5" cy="23" r="2.2" fill="#159B91" stroke="#FFFFFF" strokeWidth="1.2" />
      </svg>
      {!compact && (
        <div className="flex flex-col leading-none">
          <span className="font-heading text-base font-bold tracking-tight text-[#17212F]">
            LIFEBridge <span className="text-[#159B91]">AI</span>
          </span>
          <span className="text-[10px] font-medium tracking-wide text-[#667085] uppercase">
            Crisis Intelligence
          </span>
        </div>
      )}
    </div>
  );
}
