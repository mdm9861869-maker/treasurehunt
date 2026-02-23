import type { GameProgress, GameConfig, Egg } from "../types/index";

const STORAGE_KEY = "treasureHuntProgress";
const CONFIG_KEY = "treasureHuntConfig";

export const saveProgress = (progress: GameProgress): void => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
};

export const loadProgress = (): GameProgress | null => {
  const saved = localStorage.getItem(STORAGE_KEY);
  return saved ? JSON.parse(saved) : null;
};

export const saveConfig = (config: GameConfig): void => {
  localStorage.setItem(CONFIG_KEY, JSON.stringify(config));
};

export const loadConfig = (): GameConfig | null => {
  const saved = localStorage.getItem(CONFIG_KEY);
  return saved ? JSON.parse(saved) : null;
};

export const updateEggFound = (progress: GameProgress, eggIndex: number): GameProgress => {
  const updated = { ...progress };
  if (updated.eggs[eggIndex]) {
    updated.eggs[eggIndex].found = true;
  }
  updated.updatedAt = new Date().toISOString();
  saveProgress(updated);
  return updated;
};

export const initializeGame = (config: GameConfig): GameProgress => {
  const eggs: Egg[] = config.riddles.map((riddle, idx) => ({
    id: idx,
    location: riddle.location,
    found: false,
    riddleIndex: idx,
  }));

  const progress: GameProgress = {
    config,
    eggs,
    currentEggIndex: 0,
    startedAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  saveProgress(progress);
  return progress;
};

export const clearGameData = (): void => {
  localStorage.removeItem(STORAGE_KEY);
  localStorage.removeItem(CONFIG_KEY);
};

export const exportConfig = (config: GameConfig): string => {
  return JSON.stringify(config, null, 2);
};

export const importConfig = (jsonString: string): GameConfig | null => {
  try {
    return JSON.parse(jsonString) as GameConfig;
  } catch {
    return null;
  }
};
