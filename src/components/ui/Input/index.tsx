interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export function Input({ label, className = '', ...props }: InputProps) {
  return (
    <label className="block text-sm text-stone-900">
      {label && <span className="mb-2 block text-sm font-medium text-stone-700">{label}</span>}
      <input
        className={
          'w-full rounded-full border border-[color:var(--color-border)] bg-[color:var(--color-surface)] px-4 py-3 text-sm text-[color:var(--color-text)] shadow-sm outline-none transition duration-300 ease-out focus:border-[color:var(--color-primary)] focus-visible:ring-2 focus-visible:ring-[color:var(--color-focus)] focus-visible:ring-offset-4 ' +
          className
        }
        {...props}
      />
    </label>
  );
}
