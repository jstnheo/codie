import { useEffect, useState } from 'react';
import art from './emma.svg?raw';
import { onCelebrate } from '../Celebration';
import './emma.css';

// Emma is a small, quiet friend in the corner. She blinks now and then, waves when Codie
// comes to the home screen, and smiles big whenever celebrate() runs. She never takes touches.
const inner = art.replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '');

type Mood = 'calm' | 'wave' | 'happy';

export function Emma({ place }: { place: 'home' | 'corner' }) {
  const [mood, setMood] = useState<Mood>('calm');
  const [blink, setBlink] = useState(false);

  // Blink every few seconds, at a slightly different pace each time so it feels alive.
  useEffect(() => {
    let t = 0;
    const next = () => {
      t = window.setTimeout(() => {
        setBlink(true);
        t = window.setTimeout(() => {
          setBlink(false);
          next();
        }, 150);
      }, 2500 + Math.random() * 4000);
    };
    next();
    return () => clearTimeout(t);
  }, []);

  // Say hello with a little wave each time Codie lands on the home screen.
  useEffect(() => {
    if (place !== 'home') return setMood('calm');
    let t = window.setTimeout(() => {
      setMood('wave');
      t = window.setTimeout(() => setMood('calm'), 2200);
    }, 500);
    return () => clearTimeout(t);
  }, [place]);

  // Cheer along when an activity celebrates.
  useEffect(() => {
    let t = 0;
    const off = onCelebrate(() => {
      setMood('happy');
      clearTimeout(t);
      t = window.setTimeout(() => setMood('calm'), 2400);
    });
    return () => {
      off();
      clearTimeout(t);
    };
  }, []);

  return (
    <svg
      className={`emma emma-${place}`}
      data-mood={mood}
      data-blink={blink || undefined}
      viewBox="15 40 475 610"
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: inner }}
    />
  );
}
