import { useEffect, useRef, useState, type PointerEvent } from 'react';
import { RoundButton } from '../shared/RoundButton';
import { CloseIcon, GearIcon } from '../shared/icons';
import { Sound } from '../shared/sound';
import { LetterHelp } from '../shared/settings';
import { clearAllExcept } from '../shared/storage';
import { tap } from '../shared/tap';

// Settings are for grown-ups. Codie can't read, so this panel uses words, and it only opens
// after the gear is held down for HOLD_MS. A quick tap from Codie does nothing.
const HOLD_MS = 2000;

// Saved keys that are settings, not progress. "Start over" keeps these.
const SETTING_KEYS = ['sound', 'letterHelp'];

/** The gear button. Hold it to open settings; a ring fills up while it's held. */
export function SettingsButton({ onOpen }: { onOpen: () => void }) {
  const [holding, setHolding] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  const stop = () => {
    window.clearTimeout(timer.current);
    setHolding(false);
  };
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const start = (e: PointerEvent<HTMLButtonElement>) => {
    if (e.button !== 0) return;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      /* ignore */
    }
    window.clearTimeout(timer.current);
    setHolding(true);
    const button = e.currentTarget;
    timer.current = window.setTimeout(() => {
      setHolding(false);
      // The long press leaves the gear focused, and the browser then draws its white focus
      // ring around it. Nobody is using a keyboard here, so let go of the focus.
      button.blur();
      Sound.tap();
      onOpen();
    }, HOLD_MS);
  };

  return (
    <button
      className={`round settings-button ${holding ? 'holding' : ''}`}
      aria-label="Settings for grown-ups. Press and hold."
      onPointerDown={start}
      onPointerUp={stop}
      onPointerCancel={stop}
      // A keyboard or VoiceOver "click" has no pointer behind it, so it opens right away.
      onClick={(e) => e.detail === 0 && onOpen()}
    >
      <GearIcon />
      <svg className="hold-ring" viewBox="0 0 72 72" aria-hidden="true">
        <circle cx="36" cy="36" r="33" pathLength="100" style={{ transitionDuration: holding ? `${HOLD_MS}ms` : '0s' }} />
      </svg>
    </button>
  );
}

type PanelProps = {
  soundOn: boolean;
  onSound: (on: boolean) => void;
  onClose: () => void;
};

/** The grown-up settings panel. Everything here is saved on this iPad only. */
export function SettingsPanel({ soundOn, onSound, onClose }: PanelProps) {
  const [step, setStep] = useState<'idle' | 'confirm' | 'done'>('idle');
  const [letterHelp, setLetterHelp] = useState(LetterHelp.on);

  return (
    <div className="settings-backdrop" role="dialog" aria-modal="true" aria-labelledby="settings-title">
      <div className="settings-card">
        <div className="settings-head">
          <h2 id="settings-title">Settings</h2>
          <RoundButton label="Close settings" onPress={onClose} className="settings-close">
            <CloseIcon />
          </RoundButton>
        </div>

        <SwitchRow title="Sound" detail="Sound effects and the spoken voice" on={soundOn} onChange={onSound} />
        <SwitchRow
          title="Letter help"
          detail="In ABC, moving dashes and a gliding dot show which way to draw each line"
          on={letterHelp}
          onChange={(on) => {
            LetterHelp.on = on;
            setLetterHelp(on);
            Sound.tap();
          }}
        />

        <div className="settings-row">
          <div>
            <b>Start over</b>
            <small>
              {step === 'done'
                ? 'Done. Progress is cleared.'
                : 'Forget finished pictures and the memory game level'}
            </small>
          </div>
          {step === 'idle' && (
            <button className="settings-action" {...tap(() => setStep('confirm'))}>Start over</button>
          )}
        </div>
        {step === 'confirm' && (
          <div className="settings-confirm">
            <span>Clear all progress on this iPad?</span>
            <button className="settings-action" {...tap(() => setStep('idle'))}>Cancel</button>
            <button
              className="settings-action danger"
              {...tap(() => {
                clearAllExcept(SETTING_KEYS);
                setStep('done');
              })}
            >
              Clear
            </button>
          </div>
        )}

        <p className="settings-foot">Saved on this device only · {import.meta.env.VITE_VERSION || 'dev'}</p>
      </div>
    </div>
  );
}

type SwitchRowProps = { title: string; detail: string; on: boolean; onChange: (on: boolean) => void };

/** One on/off setting: a name and a short explanation on the left, the switch on the right. */
function SwitchRow({ title, detail, on, onChange }: SwitchRowProps) {
  return (
    <div className="settings-row">
      <div>
        <b>{title}</b>
        <small>{detail}</small>
      </div>
      <button className={`switch ${on ? 'on' : ''}`} role="switch" aria-checked={on} aria-label={title} {...tap(() => onChange(!on))}>
        <span />
      </button>
    </div>
  );
}
