'use client';

import { Button } from '@/components/ui/button';
import { useEffect, useRef, useState } from 'react';
import { toast } from 'sonner';
import { Toaster } from '../../components/ui/sonner';

export default function Page() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const noButtonRef = useRef<HTMLButtonElement | null>(null);
  const [pos, setPos] = useState({ left: 0, top: 0 });

  useEffect(() => {
    // Place the 'No' button at a sane initial position once elements mount
    moveNoButton();
    // Reposition on resize
    const onResize = () => moveNoButton();
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function moveNoButton() {
    const container = containerRef.current;
    const btn = noButtonRef.current;
    if (!container || !btn) return;

    const cRect = container.getBoundingClientRect();
    const bRect = btn.getBoundingClientRect();

    const maxLeft = Math.max(0, cRect.width - bRect.width);
    const maxTop = Math.max(0, cRect.height - bRect.height);

    const left = Math.floor(Math.random() * maxLeft);
    const top = Math.floor(Math.random() * maxTop);

    setPos({ left, top });
  }

  function handleSi() {
    toast.success('Me lo merezco. 😎😎');
  }

  return (
    <div ref={containerRef} className="min-h-[60vh] flex items-center justify-center p-8 relative">
      <Toaster />

      <div className="text-center">
        <h1 className="font-bold text-2xl mb-7">Profe, ¿Me va a poner 5?</h1>
        <div className="relative h-[120px]">
          <div className="flex gap-3 justify-center">
            <Button variant={'default'} onClick={handleSi}>
              Si
            </Button>

            {/* placeholder space so layout doesn't jump when No button moves */}
            <div className="w-4" />
          </div>

          <Button
            variant={'destructive'}
            ref={noButtonRef}
            onMouseEnter={moveNoButton}
            onClick={moveNoButton}
            className="absolute"
            style={{ left: pos.left, top: pos.top }}
          >
            No
          </Button>
        </div>
      </div>
    </div>
  );
}
