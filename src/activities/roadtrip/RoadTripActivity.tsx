import { useEffect, useState } from 'react';
import './roadtrip.css';
import { LEGS, TripMap } from './TripMap';
import { SPY_ITEMS } from './spy';
import { RoundButton } from '../../shared/RoundButton';
import { HomeIcon, RestartIcon } from '../../shared/icons';
import { Sound } from '../../shared/sound';
import { say } from '../../shared/speech';
import { celebrate } from '../../shared/Celebration';
import { load, save } from '../../shared/storage';
import { press } from '../../shared/tap';

// Road trip: a treasure map of the drive from home to Walnut Creek, with a sleep-over hotel
// on the way, and an "I spy" list of things to look for out of the window. Progress is saved,
// so the map and the list keep up with the real trip across days.

type Saved = { legsDone: number; progress: number; spotted: string[] };
const EMPTY: Saved = { legsDone: 0, progress: 0, spotted: [] };

/** What the voice says when she reaches each stop. */
const ARRIVED = ['We made it to the hotel! Time to sleep.', 'We made it to Walnut Creek! Hooray!'];

export function RoadTripActivity({ onHome }: { onHome: () => void }) {
  const [trip, setTrip] = useState<Saved>(() => ({ ...EMPTY, ...load('roadTrip', EMPTY) }));
  const update = (next: Saved) => {
    setTrip(next);
    save('roadTrip', next);
  };

  useEffect(() => {
    const t = setTimeout(() => say("We're going on a road trip! Put your finger on the car and follow the road."), 400);
    return () => clearTimeout(t);
  }, []);

  const won = trip.legsDone >= LEGS.length;
  const spotted = new Set(trip.spotted);

  const onLegDone = () => {
    const legsDone = trip.legsDone + 1;
    update({ ...trip, legsDone, progress: 0 });
    Sound.yay();
    celebrate();
    say(ARRIVED[trip.legsDone] ?? 'We made it!');
  };

  const restart = () => {
    update({ ...trip, legsDone: 0, progress: 0 });
    say("Back home. Let's drive again!");
  };

  const toggle = (id: string, name: string) => {
    const next = new Set(spotted);
    if (next.has(id)) {
      next.delete(id);
      Sound.tap();
    } else {
      next.add(id);
      Sound.pop();
      if (next.size === SPY_ITEMS.length) {
        Sound.yay();
        celebrate();
        say('You found everything!');
      } else {
        say(`You saw ${name}!`);
      }
    }
    update({ ...trip, spotted: [...next] });
  };

  return (
    <section className="screen trip-screen">
      <div className="bar">
        <RoundButton label="Home" onPress={onHome}><HomeIcon /></RoundButton>
        <div className="grow" />
        <RoundButton label="Drive again from home" onPress={restart}><RestartIcon /></RoundButton>
      </div>
      <div className="trip-stage">
        <div className={`trip-paper ${won ? 'won' : ''}`}>
          <TripMap
            legsDone={trip.legsDone}
            progress={trip.progress}
            onProgress={(progress) => update({ ...trip, progress })}
            onLegDone={onLegDone}
            onMiss={() => say('Start at the car!')}
          />
        </div>
        <div className="spy" data-scroll>
          {SPY_ITEMS.map((it) => {
            const seen = spotted.has(it.id);
            return (
              <button
                key={it.id}
                className={`spy-item ${seen ? 'seen' : ''}`}
                aria-label={it.say}
                aria-pressed={seen}
                {...press(() => toggle(it.id, it.say))}
              >
                <svg viewBox="0 0 100 100">{it.art}</svg>
                {seen && (
                  <svg viewBox="0 0 48 48" className="spy-check">
                    <circle cx="24" cy="24" r="22" fill="#22c55e" stroke="#fff" strokeWidth="4" />
                    <path d="M13 25l8 8 14-16" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
