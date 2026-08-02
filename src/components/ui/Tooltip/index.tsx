interface TooltipProps {
  content: string;
  children: React.ReactNode;
}

export function Tooltip({ content, children }: TooltipProps) {
  return (
    <div className="group relative inline-flex">
      {children}
      <span className="pointer-events-none absolute left-1/2 top-full z-10 mt-2 hidden -translate-x-1/2 rounded-xl bg-stone-900 px-3 py-2 text-xs text-white shadow-lg group-hover:block">
        {content}
      </span>
    </div>
  );
}
