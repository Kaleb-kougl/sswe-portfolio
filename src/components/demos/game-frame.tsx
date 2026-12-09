'use client';

import { useEffect, useRef } from 'react';

/**
 * The playtest build in an iframe, focused once it loads so the keyboard
 * works without a first click. The game owns its own touch handling and
 * scaling; this only sizes the box.
 */
export function GameFrame({ src, title }: { src: string; title: string }) {
  const ref = useRef<HTMLIFrameElement>(null);
  const focusGame = () => {
    ref.current?.focus();
    ref.current?.contentWindow?.focus();
  };
  // The frame can finish loading before hydration, when onLoad never fires.
  useEffect(focusGame, []);
  return (
    <iframe
      ref={ref}
      src={src}
      title={title}
      allow="fullscreen; gamepad; autoplay"
      allowFullScreen
      onLoad={focusGame}
      className="block h-full w-full border-0"
    />
  );
}
