import { useEffect, useState } from 'react';
import art from './friends.svg?raw';
import './friends.css';

// Kitty and Owl are two small, quiet friends in the corner of the home screen (names to be
// picked by Codie). They blink now and then and wave when Codie comes home. They never take
// touches, and they stay off the activity screens so nothing covers the play area.
const inner = art.replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '');

type Mood = 'calm' | 'wave';

export function Friends() {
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
    let t = window.setTimeout(() => {
      setMood('wave');
      t = window.setTimeout(() => setMood('calm'), 2200);
    }, 500);
    return () => clearTimeout(t);
  }, []);

  return (
    <svg
      className="fr"
      data-mood={mood}
      data-blink={blink || undefined}
      viewBox="0 0 300 262"
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: inner }}
    />
  );
}
