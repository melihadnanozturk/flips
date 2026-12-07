import { useState } from 'react';
import { cn } from '@/shared/lib/utils';

const FRONT_TEXT = 'flips';
const BACK_TITLE = 'Serendipity';
const BACK_SUBTITLE = 'Aramadan güzel bir şey bulmak';

const faceClassName =
  'absolute inset-0 flex flex-col items-center justify-center rounded-xl border bg-card text-card-foreground shadow-lg backface-hidden';

export function FlipCard() {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <button
      type="button"
      onClick={() => setIsFlipped((flipped) => !flipped)}
      aria-pressed={isFlipped}
      className="h-96 w-64 cursor-pointer perspective-distant"
    >
      <div
        className={cn(
          'relative h-full w-full transition-transform duration-500 transform-3d',
          isFlipped && 'rotate-y-180',
        )}
      >
        <div className={faceClassName} aria-hidden={isFlipped}>
          <span className="text-4xl font-bold">{FRONT_TEXT}</span>
        </div>
        <div className={cn(faceClassName, 'rotate-y-180')} aria-hidden={!isFlipped}>
          <h2 className="text-2xl font-bold">{BACK_TITLE}</h2>
          <p className="mt-2 text-sm text-muted-foreground">{BACK_SUBTITLE}</p>
        </div>
      </div>
    </button>
  );
}
