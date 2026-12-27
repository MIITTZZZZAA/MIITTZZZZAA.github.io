export const github = "https://github.com/MIITTZZZZAA";
export const linkedin = "https://www.linkedin.com/in/vlad-mihai-nicolae/";

export type Project = {
  name: string;
  description: string;
  tags: string[];
  url: string;
  images: [string, string][];
  category: "Web" | "Games" | "Systems" | "Live";
};

export const hosted: Project[] = [
  {
    name: "Moonphase Setter",
    category: "Live",
    url: "https://moonphasesetter.com/",
    description: "Set a mechanical moonphase watch to tonight’s sky. Rotate the dial to explore another date or follow the counter one click at a time.",
    tags: ["Interactive dial", "Lunar calendar", "Watch library"],
    images: [["moon.png", "Moonphase Setter with its gold moon dial, illumination and lunar calendar"]],
  },
  {
    name: "Watch Size Simulator",
    category: "Live",
    url: "https://watchsizesimulator.com/",
    description: "See how a watch fits before trying it on. Compare up to three cases at the same scale, or place a watch on a photo of your wrist.",
    tags: ["Canvas", "Photo overlay", "1:1 calibration"],
    images: [["watch.png", "WatchSize showing a 40 mm watch on a 17 cm wrist"]],
  },
];

export const projects: Project[] = [
  {
    name: "Chess",
    category: "Games",
    url: github + "/Chess-Game-React",
    description: "Play against Stockfish 19 in the browser or share the board with a friend. Select a piece to see its legal moves.",
    tags: ["React", "TypeScript", "Stockfish"],
    images: [["chess.png", "Chessboard showing the white knight’s legal moves"]],
  },
  {
    name: "Meal Planner",
    category: "Web",
    url: github + "/Meal-Planner",
    description: "Organize recipes into meal plans and turn the ingredients into a grocery list. Apollo updates the interface while the GraphQL server saves changes.",
    tags: ["React", "TypeScript", "GraphQL", "Apollo"],
    images: [["meal.png", "Recipe collection"], ["plan.png", "Meal plan details"]],
  },
  {
    name: "PurrHop",
    category: "Games",
    url: github + "/PurrHop---Html-game",
    description: "A one-button rooftop runner. Time each jump to dodge vents and collect golden fish as the city scrolls past.",
    tags: ["HTML", "JavaScript", "Pixel art"],
    images: [["purr.png", "A cat jumping between rooftops at sunset"], ["cat.png", "PurrHop title screen"]],
  },
  {
    name: "Discogs Watcher",
    category: "Web",
    url: github + "/Discogs-Watcher",
    description: "Track records by release ID. Refresh the watchlist to compare the lowest asking price and the number of copies for sale on Discogs.",
    tags: ["React", "TypeScript", "Discogs API"],
    images: [["discogs.png", "Discogs releases, cover artwork, prices and available copies"]],
  },
  {
    name: "Cascade",
    category: "Games",
    url: github + "/Tetris-Copy-React",
    description: "A falling-block puzzle on a 9 × 17 board. Each column falls independently after a row clears, so one placement can trigger a chain reaction.",
    tags: ["React", "JavaScript"],
    images: [["cascade.png", "Cascade gameplay with a neon board and next piece"], ["blocks.png", "Mountain landscape on the Cascade menu"]],
  },
  {
    name: "Travel Planner",
    category: "Web",
    url: github + "/Travel-Planner-with-React",
    description: "Search for a city, explore nearby attractions on a map and save favorite destinations for a trip.",
    tags: ["React", "Leaflet", "Tailwind CSS"],
    images: [["travel.jpg", "Travel Planner city search and attractions"]],
  },
  {
    name: "Access Control Models",
    category: "Systems",
    url: github + "/Implementation-Examples-of-Access-Control-Models-Tables-in-Electronic-Document-Management-Systems",
    description: "My master’s project compares how document systems grant access. A Flask backend generates database diagrams for each permission model.",
    tags: ["Angular", "Flask", "SQLAlchemy"],
    images: [["access.png", "Document management database relationships"], ["access2.png", "Alternative access control schema"]],
  },
  {
    name: "Image Color Picker",
    category: "Web",
    url: github + "/Color-Picker-With-React",
    description: "Inspect an uploaded image pixel by pixel with a magnified pointer. Read the RGB and HEX values alongside an approximate color name.",
    tags: ["React", "JavaScript"],
    images: [["color.jpg", "Sampling a pixel with the magnifier"], ["color2.jpg", "Selected color and its RGB and HEX values"]],
  },
  {
    name: "Asteroid Arcade",
    category: "Games",
    url: github + "/Asteroid-Arcade-Game-with-C-plus-plus-and-SFML",
    description: "A space shooter built with SFML. Pilot a ship through incoming asteroids and try to beat the high score.",
    tags: ["C++", "SFML"],
    images: [["asteroid.jpg", "Spaceship surrounded by asteroids"]],
  },
  {
    name: "Space-Pacman",
    category: "Games",
    url: github + "/Pac-Man-Game-with-C-plus-plus-and-SFML",
    description: "A maze game with portals, dragons and multiple game modes, built in C++ with SFML.",
    tags: ["C++", "SFML"],
    images: [["space.jpg", "Space-Pacman maze during play"]],
  },
  {
    name: "Digital Thermometer",
    category: "Systems",
    url: github + "/3-Digits-Termometer-with-Assembly-and-C",
    description: "An ATtiny861A reads a DS18B20 temperature sensor and drives a three-digit, seven-segment display.",
    tags: ["C", "Assembly", "ATtiny861A"],
    images: [["circuit.png", "Wiring simulation for the display"], ["temp.jpg", "Thermometer prototype on a breadboard"]],
  },
];
