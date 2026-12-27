export const github = "https://github.com/MIITTZZZZAA";
export const linkedin = "https://www.linkedin.com/in/vlad-mihai-nicolae/";
export type Project = {
  name: string;
  description: string;
  tags: string[];
  url: string;
  art?: "moon" | "record" | "fruit";
  live?: boolean;
};
export const projects: Project[] = [
  {
    name: "Moonphase Setter",
    description:
      "Set a mechanical watch to the current moon phase with a live dial, a simulator and a guided counter.",
    tags: ["Horology", "Lunar calendar"],
    url: "https://moonphasesetter.com/",
    art: "moon",
    live: true,
  },
  {
    name: "Discogs Watcher",
    description:
      "Keep a watchlist of records and check the lowest asking price and available copies on Discogs.",
    tags: ["React", "TypeScript", "Discogs API"],
    url: github + "/Discogs-Watcher",
    art: "record",
  },
  {
    name: "Meal Planner",
    description:
      "Save recipes, plan meals and turn ingredients into a grocery list. A full-stack project with a GraphQL API.",
    tags: ["React", "GraphQL", "Apollo"],
    url: github + "/Meal-Planner",
    art: "fruit",
  },
  {
    name: "Travel Planner",
    description: "A personal trip planning project built with React.",
    tags: ["React", "JavaScript"],
    url: github + "/Travel-Planner-with-React",
  },
  {
    name: "Access Control Models",
    description:
      "My master’s project comparing how different access rules work in electronic document management systems.",
    tags: ["Python", "Angular", "SQL"],
    url:
      github +
      "/Implementation-Examples-of-Access-Control-Models-Tables-in-Electronic-Document-Management-Systems",
  },
  {
    name: "Color Picker",
    description: "A small React tool for exploring and selecting colors.",
    tags: ["React", "JavaScript"],
    url: github + "/Color-Picker-With-React",
  },
  {
    name: "Asteroid Arcade",
    description:
      "An arcade game built in C++ with the SFML multimedia library.",
    tags: ["C++", "SFML"],
    url: github + "/Asteroid-Arcade-Game-with-C-plus-plus-and-SFML",
  },
  {
    name: "Pac-Man",
    description: "A C++ game project exploring maze navigation with SFML.",
    tags: ["C++", "SFML"],
    url: github + "/Pac-Man-Game-with-C-plus-plus-and-SFML",
  },
  {
    name: "Three-digit Thermometer",
    description:
      "An embedded programming project for a three-digit temperature display.",
    tags: ["C", "Assembly"],
    url: github + "/3-Digits-Termometer-with-Assembly-and-C",
  },
];
