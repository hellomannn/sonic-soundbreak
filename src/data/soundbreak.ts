import asset1 from '@/assets/Sonic_movie_2_-_Emerald_Hill_Zone__full_theme__43848d6c.mp3.asset.json';
import asset2 from '@/assets/LIVE_AND_LEARN_Junkie_XL_Sonic_3_movie_Oficial_Soundtrack_0082408d.mp3.asset.json';
import asset3 from '@/assets/Escape_From_the_City__City_Escape__-_Sonic_Adventure_2__OST__7d408f98.mp3.asset.json';
import asset4 from '@/assets/Sonic_Mania_OST_-_Studiopolis_Act_2_1e278fb4.mp3.asset.json';
import asset5 from '@/assets/Sonic_-_Marble_Orchestra_3caa9724.mp3.asset.json';
import asset6 from '@/assets/hero_speed_backdrop_1798372678021.jpg.asset.json';
import asset7 from '@/assets/chapter_cobalt_bg_1798372678912.jpg.asset.json';
import asset8 from '@/assets/chapter_shadow_bg_1798372679570.jpg.asset.json';
import asset9 from '@/assets/arcade_header_banner_1798372679497.jpg.asset.json';
import asset10 from '@/assets/city_escape_16bit_bg_1798373804171.jpg.asset.json';
import asset11 from '@/assets/shadow_city_16bit_bg_1798373802210.jpg.asset.json';
import asset12 from '@/assets/emerald_sky_16bit_bg_1798373801337.jpg.asset.json';

export interface NarrativeBeat {
  id: string;
  indexLabel: string;
  headline: string;
  visualType: 'sky' | 'stance' | 'shadow-tone' | 'emblem' | 'climax';
}

/**
 * 5 background MP3 tracks cycled silently 24/7 in continuous order.
 * Never exposed in UI copy or controls.
 */
export const BACKGROUND_TRACK_URLS: readonly string[] = [
  asset1.url,
  asset2.url,
  asset3.url,
  asset4.url,
  asset5.url,
];

/**
 * Strictly verbatim promo lines provided by the creator — zero plot spoilers added.
 */
export const NARRATIVE_BEATS: NarrativeBeat[] = [
  {
    id: 'beat-1',
    indexLabel: '01',
    headline: "Something Has Taken the Death Egg, You Won't Believe Who..",
    visualType: 'sky',
  },
  {
    id: 'beat-2',
    indexLabel: '02',
    headline: 'Watch as Sonic tries to find why,',
    visualType: 'stance',
  },
  {
    id: 'beat-3',
    indexLabel: '03',
    headline: 'Shadow battling his deepest darkness,',
    visualType: 'shadow-tone',
  },
  {
    id: 'beat-4',
    indexLabel: '04',
    headline: 'and the thing plotting its ultimate revenge.',
    visualType: 'emblem',
  },
  {
    id: 'beat-5',
    indexLabel: '05',
    headline: 'Sonic Soundbreak is here..',
    visualType: 'climax',
  },
];

/**
 * Every single visual asset has its background removed cleanly to transparent PNG.
 */
export const PROCESSED_ASSETS = {
  logo: '/assets/processed/logo-soundbreak-transparent.png',
  sonicLeap: '/assets/processed/sonic-leap-transparent.png',
  sonicStance: '/assets/processed/sonic-stance-transparent.png',
  sonicSky: '/assets/processed/sonic-sky-transparent.png',
  emblem: '/assets/processed/sonic-emblem-transparent.png',
  shadowPortrait: '/assets/processed/shadow-portrait.png',
  sonicIdle: '/assets/processed/sprite-idle.png',
  sonicRun: '/assets/processed/sprite-run.png',
  sonicSpin: '/assets/processed/sprite-spin.png',
  shadowIdle: '/assets/processed/shadow-idle.png',
  shadowRun: '/assets/processed/shadow-run.png',
  shadowDash: '/assets/processed/shadow-dash.png',
} as const;

/**
 * Generated no-text architectural studio backdrops copied into dist/src/assets by Vite.
 */
export const KEY_ART = {
  heroBackdrop: asset6.url,
  chapterCobalt: asset7.url,
  chapterShadow: asset8.url,
  arcadeBanner: asset9.url,
  cityEscape16Bit: asset10.url,
  shadowCity16Bit: asset11.url,
  emeraldSky16Bit: asset12.url,
} as const;

export interface UpcomingMediaSlot {
  id: string;
  indexLabel: string;
  kind: 'video' | 'image';
  title: string;
  subtitle: string;
  src: string | null;
}

/**
 * Upcoming release slots — replace `null` values with imported asset paths when ready.
 */
export const UPCOMING_RELEASE: {
  downloadUrl: string | null;
  mediaSlots: readonly UpcomingMediaSlot[];
} = {
  downloadUrl: null,
  mediaSlots: [
    {
      id: 'slot-trailer',
      indexLabel: '01',
      kind: 'video',
      title: 'Official Trailer',
      subtitle: 'Video Spot',
      src: null,
    },
    {
      id: 'slot-image-1',
      indexLabel: '02',
      kind: 'image',
      title: 'Screenshot 01',
      subtitle: 'Standard Image',
      src: null,
    },
    {
      id: 'slot-image-2',
      indexLabel: '03',
      kind: 'image',
      title: 'Screenshot 02',
      subtitle: 'Standard Image',
      src: null,
    },
    {
      id: 'slot-image-3',
      indexLabel: '04',
      kind: 'image',
      title: 'Screenshot 03',
      subtitle: 'Standard Image',
      src: null,
    },
    {
      id: 'slot-image-4',
      indexLabel: '05',
      kind: 'image',
      title: 'Screenshot 04',
      subtitle: 'Standard Image',
      src: null,
    },
  ],
};

