'use client';

import { useEffect, useState } from 'react';

export function LuxuryCursor() {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [visible, setVisible] = useState(false);
  const [hoverText, setHoverText] = useState<string | null>(null);

  useEffect(() => {
    const onMove = (event: MouseEvent) => {
      setPosition({ x: event.clientX, y: event.clientY });
      setVisible(true);

      const target = event.target as HTMLElement | null;
      if (target) {
        const cursorAttr = target.closest('[data-cursor]')?.getAttribute('data-cursor');
        const isImg = target.tagName === 'IMG' || target.closest('article');

        if (cursorAttr) {
          setHoverText(cursorAttr);
        } else if (isImg) {
          setHoverText('VIEW');
        } else {
          setHoverText(null);
        }
      }
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('mousemove', onMove);
    document.body.addEventListener('mouseleave', onLeave);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.body.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed left-0 top-0 z-[120] -translate-x-1/2 -translate-y-1/2 rounded-full transition-all duration-150 ease-out flex items-center justify-center ${
        hoverText
          ? 'h-14 w-14 border border-[#c5a880] bg-black/80 text-white backdrop-blur-md shadow-xl scale-100'
          : 'h-4 w-4 border border-[#c5a880]/80 bg-[#c5a880]/20 scale-100'
      }`}
      style={{
        transform: `translate3d(${position.x}px, ${position.y}px, 0)`,
      }}
    >
      {hoverText && (
        <span className="text-[9px] font-semibold uppercase tracking-[0.25em] text-[#c5a880] animate-fade-up">
          {hoverText}
        </span>
      )}
    </div>
  );
}
