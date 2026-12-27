export const siteConfig = {
  name: "Vijay Pratap",
  tagline: "My world consists of stories, algorithms, cinema, books, cycling, whiskey, and philosophies, which I twist and turn to my convenience.",
  description: "Filmmaker, writer, cyclist, and recovering data scientist. Exploring stories through every medium I can find.",
  url: "https://vijaypratap.com",

  social: {
    phone: "+919886908726",
    email: "pratap424@gmail.com",
    instagram: "https://instagram.com/vijaypratap",
    youtube: "https://www.youtube.com/@vijaypratap1124",
    linkedin: "https://linkedin.com/in/vijaypratap",
  },

  about: {
  "headline": "‘That’s interesting’ — these two words have driven me.",
  "paragraphs": [
    "I am Vijay Pratap.",
    "I graduated from the Satyajit Ray Film and Television Institute (SRFTI) in 2026, specializing in Writing.",
    "I have written and directed several short films and documentaries. My last short film 'What’s In A Name' was selected at IDSFFK 2025. My other short films include 'God Is Watching', 'Unzipped', 'Breaking News'. In addition, I did research for 'Land Of Our Fathers', a documentary on human-elephant conflict, which won at a couple of film festivals.",
    "My work is inspired by the works of ‘RRR’ — Ram Gopal Varma, Ruskin Bond, and AR Rahman. Among contemporaries, I wouldn’t shy to steal from Jafar Panahi and Sean Baker.",
    "Prior to filmmaking, I was Head of Data Science. I wrote algorithms and led teams that predicted resignations, pregnancies, medicine refills, cinema tickets, and more. For a decade, I found patterns in data to influence consumers' decisions.",
    "I’m an electrical engineer by education. As a long-distance cyclist, I have cycled across India. I’m learning piano only to play Hans Zimmer’s Interstellar before I die.",
    "Apna Friday Aayega!"
  ],
  "portrait": "/images/intersection.webp"
},
  categories: [
    { id: "writings", label: "Stories", description: "I love writing, and fortunately, writing loves me back!" },
    { id: "films", label: "Films", description: "Watching a film in a theatre is magic." },
    { id: "data-science", label: "AI & Data Science", description: "Writing code is strikingly similar to writing stories." },
    { id: "cycling", label: "Cycling", description: "Riding a bicycle, I'm the luckiest guy in the world." },
    { id: "books", label: "Books", description: "We live the lives of others when we read their thoughts." },
    { id: "road-to-wisdom", label: "Road To Wisdom", description: "Life's greatest wisdom is written behind trucks." },
    { id: "posters", label: "Posters", description: "Visual experiments and poster designs" },
  ],
} as const;

export type Category = typeof siteConfig.categories[number]['id'];
