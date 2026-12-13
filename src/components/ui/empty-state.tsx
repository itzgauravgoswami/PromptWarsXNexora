import React from "react";
import Image from "next/image";

interface EmptyStateProps {
  title: string;
  description: string;
  action?: React.ReactNode;
}

export function EmptyState({ title, description, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#E7EAF0] bg-white p-8 text-center">
      <div className="relative h-28 w-48 overflow-hidden rounded-xl border border-[#E7EAF0] bg-[#F7F8FA]">
        <Image
          src="/images/empty-state.jpg"
          alt="Minimalist bridge illustration representing crisis resolution"
          fill
          sizes="192px"
          className="object-cover"
        />
      </div>
      <h3 className="mt-4 font-heading text-base font-bold text-[#17212F]">
        {title}
      </h3>
      <p className="mt-1 max-w-sm text-xs text-[#667085]">{description}</p>
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}
