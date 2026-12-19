// The pages of the sticker book. Each page has its own scenery, its own stickers and its own
// saved picture. To add a page: draw its scenery and stickers in a new file and add it here.

import type { ReactNode } from 'react';
import { RoadArt } from './road';
import { FarmArt } from './farm';
import { ROAD_STICKERS, type Sticker } from './stickers';
import { FARM_STICKERS } from './farm';
import { CastleArt, CASTLE_STICKERS } from './castle';
import { BeachArt, BEACH_STICKERS } from './beach';
import { DinoArt, DINO_STICKERS } from './dinos';
import { SpaceArt, SPACE_STICKERS } from './space';

export type Page = {
  /** What's saved. Don't rename one that's in use. */
  id: string;
  /** What the voice says when she turns to it. */
  say: string;
  /** The scenery's box. */
  w: number;
  h: number;
  /** A sticker's width on this page, in the scenery's units (about a sixth of the width). */
  size: number;
  art: ReactNode;
  stickers: Sticker[];
};

export const PAGES: Page[] = [
  { id: 'road', say: 'The road trip!', w: 480, h: 300, size: 64, art: <RoadArt />, stickers: ROAD_STICKERS },
  { id: 'farm', say: 'The farm!', w: 800, h: 500, size: 124, art: <FarmArt />, stickers: FARM_STICKERS },
  { id: 'castle', say: 'The winter castle!', w: 800, h: 500, size: 124, art: <CastleArt />, stickers: CASTLE_STICKERS },
  { id: 'beach', say: 'The beach!', w: 800, h: 500, size: 124, art: <BeachArt />, stickers: BEACH_STICKERS },
  { id: 'dinos', say: 'The dinosaurs!', w: 800, h: 500, size: 124, art: <DinoArt />, stickers: DINO_STICKERS },
  { id: 'space', say: 'Outer space!', w: 800, h: 500, size: 124, art: <SpaceArt />, stickers: SPACE_STICKERS },
];
