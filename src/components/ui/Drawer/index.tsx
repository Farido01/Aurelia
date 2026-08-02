interface DrawerProps {
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
}

export function Drawer({ open, onClose, children }: DrawerProps) {
  return (
    <div className={`fixed inset-0 z-50 transition ${open ? 'visible' : 'invisible'}`}>
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div className={`absolute right-0 top-0 h-full w-full max-w-md bg-white p-6 shadow-xl transition-transform ${open ? 'translate-x-0' : 'translate-x-full'}`}>
        {children}
      </div>
    </div>
  );
}
