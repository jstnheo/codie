import { useEffect, useState } from 'react';
import art from './friends.svg?raw';
import { onCelebrate } from '../Celebration';
import './friends.css';

// Kitty and Owl are two small, quiet friends in the corner (names to be picked by Codie).
// They blink now and then, wave when Codie comes to the home screen, and cheer whenever
// celebrate() runs. They never take touches.
const inner = art.replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '');

type Mood = 'calm' | 'wave' | 'happy';

export function Friends({ place }: { place: 'home' | 'corner' }) {
  const [mood, setMood] = useState<Mood>('calm');
  const [blink, setBlink] = useState(false);

  // Blink every few seconds, at a slightly different pace each time so they feel alive.
  useEffect(() => {
    let t = 0;
    const next = () => {
      t = window.setTimeout(() => {
        setBlink(true);
        t = window.setTimeout(() => {
          setBlink(false);
          next();
        }, 160);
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
      className={`fr fr-${place}`}
      data-mood={mood}
      data-blink={blink || undefined}
      viewBox="0 0 300 262"
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: inner }}
    />
  );
}
