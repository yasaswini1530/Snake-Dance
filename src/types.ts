export interface Track {
  id: string;
  title: string;
  artist: string;
  url: string;
  color: string;
}

export type Point = {
  x: number;
  y: number;
};

export enum GameStatus {
  IDLE = 'IDLE',
  PLAYING = 'PLAYING',
  GAMEOVER = 'GAMEOVER',
  PAUSED = 'PAUSED',
}

export type Direction = 'UP' | 'DOWN' | 'LEFT' | 'RIGHT';
