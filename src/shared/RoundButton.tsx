import type { ReactNode } from 'react';
import { Sound } from './sound';
import { tap } from './tap';

type Props = {
  label: string;
  onPress: () => void;
  big?: boolean;
  pulse?: boolean;
  className?: string;
  children: ReactNode;
};

/** The big round white button used for Home, Back, Next and so on. Plays a tap sound. */
export function RoundButton({ label, onPress, big, pulse, className = '', children }: Props) {
  return (
    <button
      className={`round ${big ? 'big' : ''} ${pulse ? 'pulse' : ''} ${className}`}
      aria-label={label}
      {...tap(() => {
        Sound.tap();
        onPress();
      })}
    >
      {children}
    </button>
  );
}
