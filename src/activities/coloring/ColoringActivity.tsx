import { useState, type CSSProperties } from 'react';
import './coloring.css';
import { PICTURES, isRegion, type Picture } from './pictures';
import { PictureSvg } from './PictureSvg';
import { RoundButton } from '../../shared/RoundButton';
import { GridIcon, HomeIcon, StarIcon } from '../../shared/icons';
import { Sound } from '../../shared/sound';
import { NUMBER_WORDS, say } from '../../shared/speech';
import { celebrate } from '../../shared/Celebration';
import { load, save } from '../../shared/storage';
import { press, tap } from '../../shared/tap';

export function ColoringActivity({ onHome }: { onHome: () => void }) {
  const [picture, setPicture] = useState<Picture | null>(null);
  const [finished, setFinished] = useState<string[]>(() => load('paintDone', []));

  const markFinished = (id: string) => {
    const next = finished.includes(id) ? finished : [...finished, id];
    setFinished(next);
    save('paintDone', next);
  };

  if (picture) {
    return <ColoringPage key={picture.id} picture={picture} onHome={onHome} onGallery={() => setPicture(null)} onFinish={markFinished} />;
  }

  return (
    <section className="screen coloring-screen">
      <div className="bar">
        <RoundButton label="Home" onPress={onHome}><HomeIcon /></RoundButton>
      </div>
      <div className="grid" data-scroll>
        {PICTURES.map((p) => {
          const done = finished.includes(p.id);
          return (
            <button
              key={p.id}
              className="thumb"
              aria-label={`Picture ${p.id}`}
              {...tap(() => {
                Sound.tap();
                setPicture(p);
              })}
            >
              <PictureSvg picture={p} mode={done ? 'done' : 'thumb'} />
              {done && <span className="badge"><StarIcon /></span>}
            </button>
          );
        })}
      </div>
    </section>
  );
}

type PageProps = { picture: Picture; onHome: () => void; onGallery: () => void; onFinish: (id: string) => void };

function ColoringPage({ picture: p, onHome, onGallery, onFinish }: PageProps) {
  const [sel, setSel] = useState(1);
  const [filled, setFilled] = useState<Set<number>>(new Set());
  const [won, setWon] = useState(false);
  const [wiggle, setWiggle] = useState<{ index: number; key: number } | null>(null);
  const [hint, setHint] = useState<{ n: number; key: number } | null>(null);

  const regionCount = p.items.filter(isRegion).length;
  const colorDone = (n: number, f: Set<number>) => p.items.every((it, i) => !isRegion(it) || it.n !== n || f.has(i));

  const tapRegion = (i: number) => {
    const it = p.items[i];
    if (won || filled.has(i) || !isRegion(it)) return;
    if (it.n === sel) {
      const next = new Set(filled).add(i);
      setFilled(next);
      if (next.size === regionCount) {
        setWon(true);
        onFinish(p.id);
        Sound.yay();
        celebrate();
        say('You did it!');
        return;
      }
      Sound.pop();
      // When a color is used up, move on to the next unfinished color for her.
      if (colorDone(sel, next)) {
        const nx = p.colors.findIndex((_, j) => !colorDone(j + 1, next));
        if (nx >= 0) setSel(nx + 1);
      }
    } else {
      // Wrong color: say the number and wiggle both the label and the matching paint pot.
      Sound.boop();
      say(NUMBER_WORDS[it.n - 1]);
      setWiggle({ index: i, key: Date.now() });
      setHint({ n: it.n, key: Date.now() });
    }
  };

  return (
    <section className="screen coloring-screen">
      <div className="bar">
        <RoundButton label="Home" onPress={onHome}><HomeIcon /></RoundButton>
        <RoundButton label="Pictures" pulse={won} onPress={onGallery}><GridIcon /></RoundButton>
      </div>
      <div className="pstage">
        <div className="pic">
          <PictureSvg picture={p} mode="play" filled={filled} wiggle={wiggle} hideLabels={won} onTapRegion={tapRegion} />
        </div>
        <div className="pal">
          {p.colors.map((c, i) => {
            const n = i + 1;
            return (
              <button
                key={hint?.n === n ? `h${hint.key}` : n}
                className={`blob ${sel === n ? 'sel' : ''} ${colorDone(n, filled) ? 'done' : ''} ${hint?.n === n ? 'hint' : ''}`}
                style={{ '--c': c } as CSSProperties}
                aria-label={`Color ${n}`}
                // Paint pots react the moment she touches them, like the shapes in the picture do.
                {...press(() => {
                  if (won) return;
                  setSel(n);
                  Sound.tap();
                  say(NUMBER_WORDS[i]);
                })}
              >
                <span>{n}</span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
