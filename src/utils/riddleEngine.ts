import type { Riddle } from "../types/index";

const livingRoomRiddles = [
  {
    main: "I sit with remotes by my side, where you cuddle up to watch with pride. Find me if you're feeling cozy and can spot where humans relax so dozy!",
    help: "Think about where you sit to watch movies or TV."
  },
  {
    main: "I have a glass face and tick away, I hang above to show the day. Look upward to find your prize today, in the room where time holds its frame, they say!",
    help: "I'm usually on the wall above furniture."
  },
  {
    main: "I stand tall with books and decorations so fine, a wooden guardian with treasures that shine. Behind or beside me is where you'll find your treat, a glossy surprise makes the hunt complete!",
    help: "I'm a piece of sturdy furniture that holds things."
  },
  {
    main: "Soft and fluffy, I cushion your rest, four legs hold me, I'm truly the best. Check under or near me for your egg surprise, a cozy spot where comfort lies!",
    help: "Think about furniture you sit or lie on."
  },
];

const kitchenRiddles = [
  {
    main: "I'm made of cold steel or maybe wood, with shelves inside misunderstood. I keep things fresh and help you eat, peek behind my door for something sweet!",
    help: "I'm a big kitchen appliance that keeps food cold."
  },
  {
    main: "I stand in the corner or against the wall, with many drawers and compartments tall. Open my doors to find what's inside, your precious egg waits with nowhere to hide!",
    help: "I'm used to store kitchen supplies and food."
  },
  {
    main: "I hold your utensils, spoons, and forks too, cups and dishes of every hue. Pull out my drawers and search with care, your egg is hiding somewhere in there!",
    help: "I'm where you keep plates, bowls, and glasses."
  },
  {
    main: "I'm the countertop companion, sleek and bright, dispensing your liquid morning and night. Beside or behind me lies your treasure deep, a golden egg for keepsakes you keep!",
    help: "Think about appliances on the kitchen counter."
  },
];

const getRandomRiddle = (location: string, eggNumber: number): { main: string; help: string } => {
  const riddles = location === "Kitchen" ? kitchenRiddles : livingRoomRiddles;
  const index = (eggNumber + location.charCodeAt(0)) % riddles.length;
  return riddles[index];
};

export const generateRiddles = (numEggs: number, locations: string[]): Riddle[] => {
  const riddles: Riddle[] = [];
  
  for (let i = 0; i < numEggs; i++) {
    const location = locations[i % locations.length];
    const riddle = getRandomRiddle(location, i);
    
    riddles.push({
      id: i,
      mainClue: riddle.main,
      helpClue: riddle.help,
      location,
      eggNumber: i + 1,
    });
  }
  
  return riddles;
};

// Generate admin instructions
export const generateAdminInsructions = (riddles: Riddle[]): string[] => {
  return riddles.map((riddle, idx) => {
    return `🥚 EGG #${idx + 1} - LOCATION: ${riddle.location.toUpperCase()}\n${riddle.mainClue}\n\nHint for you: ${riddle.helpClue}`;
  });
};
