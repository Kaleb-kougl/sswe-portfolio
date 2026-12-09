import type { Metadata, Viewport } from 'next';
import Link from 'next/link';

import { GameFrame } from '@/components/demos/game-frame';
import { CONTACT_INFO } from '@/data/contact';

/**
 * /play — the block roguelike playtest build.
 *
 * The game is a Vite + PixiJS build copied into public/games/block-roguelike/
 * (built with `base: './'`, so it runs from any folder). This page frames it
 * under a thin bar with a way back and a way to send feedback. The game itself
 * handles keyboard, controller and touch; on a phone, "Full screen" opens the
 * build on its own for the most room.
 *
 * To update it: in the game repo run `npx vite build --outDir <tmp>` (or
 * `npm run build`), then replace public/games/block-roguelike/ with the output.
 */

const TITLE = 'Block Roguelike playtest';
const DESCRIPTION =
  'Play the work-in-progress falling-block roguelike deckbuilder by Kaleb Kougl, and send feedback.';
const GAME_SRC = '/games/block-roguelike/index.html';

const FEEDBACK_HREF = `mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(
  'Block Roguelike playtest feedback',
)}&body=${encodeURIComponent(
  'Device and browser:\nHow far I got:\nWhat felt good:\nWhat felt bad or confusing:\nBugs:\n',
)}`;

export const metadata: Metadata = {
  title: `${TITLE} | Kaleb Kougl`,
  description: DESCRIPTION,
  alternates: { canonical: '/play' },
  openGraph: {
    title: `${TITLE} | Kaleb Kougl`,
    description: DESCRIPTION,
    url: '/play',
    type: 'website',
  },
};

export const viewport: Viewport = {
  themeColor: '#0a0818',
  viewportFit: 'cover',
};

const BAR_LINK =
  'inline-flex min-h-[44px] items-center rounded-full px-3 font-ui text-[14px] font-semibold text-white/75 transition-colors hover:text-white';

export default function PlayPage() {
  return (
    <div className="fixed inset-0 flex flex-col bg-[#0a0818] [padding-top:env(safe-area-inset-top)]">
      <header className="flex h-12 shrink-0 items-center gap-1 px-2">
        <Link href="/" className={BAR_LINK}>
          <span aria-hidden="true">←&nbsp;</span>
          <span className="sr-only">Back to </span>Kaleb Kougl
        </Link>
        <span className="ml-1 hidden truncate font-ui text-[14px] text-white/45 sm:inline">
          Block Roguelike · playtest build
        </span>
        <span className="flex-1" />
        <a href={FEEDBACK_HREF} className={`${BAR_LINK} bg-white/10 text-white hover:bg-white/15`}>
          Send feedback
        </a>
        <a href={GAME_SRC} className={BAR_LINK}>
          Full screen
        </a>
      </header>
      <main className="min-h-0 flex-1">
        <h1 className="sr-only">{TITLE}</h1>
        <GameFrame src={GAME_SRC} title="Block Roguelike" />
      </main>
    </div>
  );
}
