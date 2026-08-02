import React from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  loading?: boolean;
  className?: string;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary: 'border border-stone-950 bg-stone-950 text-white hover:bg-stone-800 shadow-md',
  secondary: 'border border-[#c5a880] bg-[#c5a880] text-stone-950 hover:bg-[#b08f64] shadow-md',
  outline: 'border border-stone-900 bg-transparent text-stone-950 hover:bg-stone-950 hover:text-white',
  ghost: 'border border-transparent bg-transparent text-stone-900 hover:bg-stone-100',
  danger: 'border border-rose-600 bg-rose-600 text-white hover:bg-rose-500',
};

export function Button({
  variant = 'primary',
  loading,
  className = '',
  children,
  type = 'button',
  ...props
}: ButtonProps) {
  return (
    <button
      className={
        'inline-flex items-center justify-center rounded-none px-6 py-3.5 text-[0.7rem] font-semibold uppercase tracking-[0.28em] transition-all duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c5a880] disabled:cursor-not-allowed disabled:opacity-50 ' +
        variantStyles[variant] +
        ' ' +
        className
      }
      type={type}
      disabled={loading || props.disabled}
      aria-busy={loading || undefined}
      {...props}
    >
      {loading ? 'Загрузка...' : children}
    </button>
  );
}
