export interface GifAsset {
  id: string;
  path: string;
  enabled: boolean;
  sourceUrl: string;
  placeholderLabel: string;
  placeholderSubtext: string;
  stickerTag: string;
}

export interface SoundAsset {
  id: SoundKey;
  path: string;
  enabled: boolean;
  sourceUrl: string;
  volume?: number;
}

export type SoundKey =
  | 'click'
  | 'stamp'
  | 'boot'
  | 'loading'
  | 'alert'
  | 'celebrate'
  | 'evidence'
  | 'chaos1'
  | 'chaos2'
  | 'chaos3'
  | 'chaos4'
  | 'chaos5'
  | 'reject'
  | 'success'
  | 'closed'
  | 'shutdown';

export const GIF_ASSETS: Record<string, GifAsset> = {
  entrance: {
    id: 'entrance',
    path: '/gifs/entrance.gif',
    enabled: true,
    sourceUrl: 'https://giphy.com/gifs/cat-minecraft-lava-lRi3x2FiotRddDOsqS',
    placeholderLabel: 'GIF_00 // PORTAL ENTRANCE',
    placeholderSubtext: 'Suspicious cat monitoring Ministry servers',
    stickerTag: 'INCOMING',
  },
  newYear: {
    id: 'newYear',
    path: '/gifs/new-year-2027.gif',
    enabled: true,
    sourceUrl: 'https://giphy.com/gifs/cat-disco-turntable-lkbNG2zqzHZUA',
    placeholderLabel: 'GIF_01 // CELEBRATORY FIREWORKS',
    placeholderSubtext: 'Disco cat celebrating 2027',
    stickerTag: '2027 VIBES',
  },
  investigation: {
    id: 'investigation',
    path: '/gifs/investigation-file.gif',
    enabled: true,
    sourceUrl: 'https://giphy.com/gifs/impastortv-tv-land-tvland-3oriO8vwmRIZO6kcNO',
    placeholderLabel: 'GIF_02 // DETECTIVE INSPECTION',
    placeholderSubtext: 'Examining missing Indore travel records',
    stickerTag: 'CLASSIFIED',
  },
  evidence: {
    id: 'evidence',
    path: '/gifs/evidence.gif',
    enabled: true,
    sourceUrl: 'https://giphy.com/gifs/sassy-cat-upkgrelease-me-looking-at-you-uog4qPznbTMg46Nbg7',
    placeholderLabel: 'GIF_03 // SUSPICIOUS SIDE-EYE',
    placeholderSubtext: 'Reviewing Exhibit A through D',
    stickerTag: 'EXHIBITS',
  },
  chaos1: {
    id: 'chaos1',
    path: '/gifs/chaos-1.gif',
    enabled: true,
    sourceUrl: 'https://giphy.com/gifs/cat-face-cats-qZgHBlenHa1zKqy6Zn',
    placeholderLabel: 'GIF_CHAOS_01 // MINOR CONCERN',
    placeholderSubtext: 'Slightly confused cat',
    stickerTag: 'LVL 1',
  },
  chaos2: {
    id: 'chaos2',
    path: '/gifs/chaos-2.gif',
    enabled: true,
    sourceUrl: 'https://giphy.com/gifs/gilmore-girls-ggbr-gilmorebrasil-xUPGcjUQcWclgK94ti',
    placeholderLabel: 'GIF_CHAOS_02 // CONFUSED MATH',
    placeholderSubtext: '47-second Ministry mathematical analysis',
    stickerTag: 'LVL 2',
  },
  chaos3: {
    id: 'chaos3',
    path: '/gifs/chaos-3.gif',
    enabled: true,
    sourceUrl: 'https://giphy.com/gifs/crying-cat-thumbs-up-holding-back-tears-62bRBJV1ccA9nyLmKy',
    placeholderLabel: 'GIF_CHAOS_03 // CHAI BREAK',
    placeholderSubtext: 'Holding back tears on chai break',
    stickerTag: 'LVL 3',
  },
  chaos4: {
    id: 'chaos4',
    path: '/gifs/chaos-4.gif',
    enabled: true,
    sourceUrl: 'https://giphy.com/gifs/wandwmusic-wandw-spinning-cat-oiia-1OrIIOIcRTDaNidc5p',
    placeholderLabel: 'GIF_CHAOS_04 // SYSTEM GLITCH',
    placeholderSubtext: 'Spinning cat parser crash',
    stickerTag: 'LVL 4',
  },
  chaos5: {
    id: 'chaos5',
    path: '/gifs/chaos-5.gif',
    enabled: true,
    sourceUrl: 'https://giphy.com/gifs/loop-Z1BTGhofioRxK',
    placeholderLabel: 'GIF_CHAOS_05 // TOTAL CHAOS',
    placeholderSubtext: 'This is fine — team went for poha and jalebi',
    stickerTag: 'LVL 5',
  },
  rejection: {
    id: 'rejection',
    path: '/gifs/rejection.gif',
    enabled: true,
    sourceUrl: 'https://giphy.com/gifs/announces-carly-OvrMMjROnZvHi',
    placeholderLabel: 'GIF_REJECT // BUREAUCRATIC SIGH',
    placeholderSubtext: 'Disappointed judge reaction',
    stickerTag: 'DENIED',
  },
  accepted: {
    id: 'accepted',
    path: '/gifs/accepted.gif',
    enabled: true,
    sourceUrl: 'https://giphy.com/gifs/dancing-fresh-prince-of-bel-air-carlton-pa37AAGzKXoek',
    placeholderLabel: 'GIF_VICTORY // MISSION ACCEPTED',
    placeholderSubtext: 'Victory dance celebration',
    stickerTag: 'APPROVED',
  },
  closed: {
    id: 'closed',
    path: '/gifs/closed.gif',
    enabled: true,
    sourceUrl: 'https://giphy.com/gifs/abcnetwork-stumptown-stumptownabc-mEsujaAW7alxQ3ShzL',
    placeholderLabel: 'GIF_CLOSED // CASE ARCHIVED',
    placeholderSubtext: 'Case closed farewell',
    stickerTag: 'ARCHIVED',
  },
};

export const SOUND_ASSETS: Record<SoundKey, SoundAsset> = {
  click: {
    id: 'click',
    path: '/sounds/click.mp3',
    enabled: true,
    sourceUrl: 'https://www.myinstants.com/en/instant/mouse-click-sound-63406/',
    volume: 0.45,
  },
  boot: {
    id: 'boot',
    path: '/sounds/boot.mp3',
    enabled: true,
    sourceUrl: 'https://www.myinstants.com/en/instant/discord-notification-38119/',
    volume: 0.35,
  },
  loading: {
    id: 'loading',
    path: '/sounds/loading.mp3',
    enabled: true,
    sourceUrl: 'https://www.myinstants.com/en/instant/keyboard-typing-sound-16012/',
    volume: 0.35,
  },
  stamp: {
    id: 'stamp',
    path: '/sounds/stamp.mp3',
    enabled: true,
    sourceUrl: 'https://www.myinstants.com/en/instant/vine-boom-sound-70972/',
    volume: 0.4,
  },
  alert: {
    id: 'alert',
    path: '/sounds/alert.mp3',
    enabled: true,
    sourceUrl: 'https://www.myinstants.com/en/instant/sync-alarm-67622/',
    volume: 0.32,
  },
  celebrate: {
    id: 'celebrate',
    path: '/sounds/celebrate.mp3',
    enabled: true,
    sourceUrl: 'https://www.myinstants.com/en/instant/ta-da-35796/',
    volume: 0.4,
  },
  evidence: {
    id: 'evidence',
    path: '/sounds/evidence.mp3',
    enabled: true,
    sourceUrl: 'https://www.myinstants.com/en/instant/dun-dun-dunnnnnnnn-68584/',
    volume: 0.38,
  },
  chaos1: {
    id: 'chaos1',
    path: '/sounds/chaos-1.mp3',
    enabled: true,
    sourceUrl: 'https://www.myinstants.com/en/instant/huh-cat-meme-88154/',
    volume: 0.42,
  },
  chaos2: {
    id: 'chaos2',
    path: '/sounds/chaos-2.mp3',
    enabled: true,
    sourceUrl: 'https://www.myinstants.com/en/instant/elevator-music-background-5865/',
    volume: 0.32,
  },
  chaos3: {
    id: 'chaos3',
    path: '/sounds/chaos-3.mp3',
    enabled: true,
    sourceUrl: 'https://www.myinstants.com/en/instant/emotional-damage-meme-74555/',
    volume: 0.42,
  },
  chaos4: {
    id: 'chaos4',
    path: '/sounds/chaos-4.mp3',
    enabled: true,
    sourceUrl: 'https://www.myinstants.com/en/instant/windows-xp-critical-error-full-version-77264/',
    volume: 0.42,
  },
  chaos5: {
    id: 'chaos5',
    path: '/sounds/chaos-5.mp3',
    enabled: true,
    sourceUrl: 'https://www.myinstants.com/en/instant/999-social-credit-siren-82729/',
    volume: 0.34,
  },
  reject: {
    id: 'reject',
    path: '/sounds/reject.mp3',
    enabled: true,
    sourceUrl: 'https://www.myinstants.com/en/instant/sad-trombone/',
    volume: 0.4,
  },
  success: {
    id: 'success',
    path: '/sounds/success.mp3',
    enabled: true,
    sourceUrl: 'https://www.myinstants.com/en/instant/crowd-cheer-applause-73083/',
    volume: 0.4,
  },
  closed: {
    id: 'closed',
    path: '/sounds/closed.mp3',
    enabled: true,
    sourceUrl: 'https://www.myinstants.com/en/instant/ba-dumm-tss-7305/',
    volume: 0.4,
  },
  shutdown: {
    id: 'shutdown',
    path: '/sounds/shutdown.mp3',
    enabled: true,
    sourceUrl: 'https://www.myinstants.com/en/instant/windows-xp-shutdown/',
    volume: 0.42,
  },
};

export const NEXT_SCREEN_PRELOAD: Record<string, { gifs: string[]; sounds: SoundKey[] }> = {
  portal: { gifs: ['newYear'], sounds: ['celebrate', 'click'] },
  'new-year': { gifs: ['investigation'], sounds: ['stamp', 'evidence'] },
  investigation: { gifs: ['evidence'], sounds: ['evidence', 'alert'] },
  evidence: { gifs: ['chaos1'], sounds: ['chaos1', 'click'] },
  'chaos-1': { gifs: ['chaos2'], sounds: ['chaos2'] },
  'chaos-2': { gifs: ['chaos3'], sounds: ['chaos3'] },
  'chaos-3': { gifs: ['chaos4'], sounds: ['chaos4'] },
  'chaos-4': { gifs: ['chaos5'], sounds: ['chaos5'] },
  'chaos-5': { gifs: ['accepted', 'rejection'], sounds: ['stamp', 'success', 'reject'] },
  verdict: { gifs: ['accepted', 'rejection', 'closed'], sounds: ['success', 'reject', 'closed'] },
  rejection: { gifs: ['closed'], sounds: ['closed', 'shutdown'] },
  accepted: { gifs: ['closed'], sounds: ['closed', 'shutdown'] },
};
