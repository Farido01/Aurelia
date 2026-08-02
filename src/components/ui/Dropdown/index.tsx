interface DropdownProps {
  label: string;
  children: React.ReactNode;
}

export function Dropdown({ label, children }: DropdownProps) {
  return (
    <div className="relative inline-block text-left">
      <button className="rounded-full border border-stone-200 bg-white px-4 py-2 text-sm font-semibold text-stone-900">{label}</button>
      <div className="absolute right-0 mt-2 w-56 rounded-[1.5rem] border border-stone-200 bg-white p-4 shadow-lg">
        {children}
      </div>
    </div>
  );
}
