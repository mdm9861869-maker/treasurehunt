export interface Egg {
  id: number;
  location: string; // "Living Room" | "Kitchen"
  found: boolean;
  riddleIndex: number;
}

export interface Riddle {
  id: number;
  mainClue: string;
  helpClue: string;
  location: string;
  eggNumber: number;
}

export interface GameConfig {
  totalEggs: number;
  eggLocations: string[]; // Rooms: "Living Room", "Kitchen"
  riddles: Riddle[];
  createdAt: string;
}

export interface GameProgress {
  config: GameConfig;
  eggs: Egg[];
  currentEggIndex: number;
  startedAt: string;
  updatedAt: string;
}
