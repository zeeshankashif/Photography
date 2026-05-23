export interface Project {
  id: string;
  title: string;
  category: string;
  year: string;
  image: string;
  camera: string;
  lens: string;
  specs: {
    iso: string;
    aperture: string;
    shutter: string;
  };
  description: string;
}

export interface Exhibition {
  id: string;
  title: string;
  location: string;
  date: string;
}

export interface ExpeditionItem {
  id: string;
  title: string;
  location: string;
  image: string;
}

export const PROJECTS: Project[] = [
  {
    id: "01",
    title: "MONO",
    category: "Brutalist Architecture",
    year: "2026",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
    camera: "Leica M11-P",
    lens: "Summilux 35mm f/1.4 ASPH",
    specs: {
      iso: "64",
      aperture: "f/1.4",
      shutter: "1/1000s"
    },
    description: "An exploration of raw concrete forms intersecting with razor-sharp morning shadows. Documented across Berlin's suburban monolithic estates."
  },
  {
    id: "02",
    title: "SILENCE",
    category: "Atmospheric Landscapes",
    year: "2025",
    image: "https://images.unsplash.com/photo-1505118380757-91f5f5632de0?auto=format&fit=crop&w=1200&q=80",
    camera: "Hasselblad X2D 100C",
    lens: "XCD 38mm f/2.5 V",
    specs: {
      iso: "100",
      aperture: "f/4.0",
      shutter: "1/250s"
    },
    description: "Capturing the absolute stillness of northern coastlines during nautical twilight. A silent study in infinite horizons, oceanic ink, and lingering fog."
  },
  {
    id: "03",
    title: "TEMPEST",
    category: "Desert Monoliths",
    year: "2026",
    image: "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=1200&q=80",
    camera: "Hasselblad X2D 100C",
    lens: "XCD 90mm f/2.5 V",
    specs: {
      iso: "64",
      aperture: "f/5.6",
      shutter: "1/500s"
    },
    description: "Sculpted sand dunes and scorching textures of death valley. The alignment of sun and ridge contours creates a stark, graphic partition of dark and golden fields."
  },
  {
    id: "04",
    title: "CHROMA",
    category: "Editorial Portraiture",
    year: "2026",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1200&q=80",
    camera: "Leica M11-P",
    lens: "Summicron 50mm f/2.0 APO-ASPH",
    specs: {
      iso: "200",
      aperture: "f/2.0",
      shutter: "1/200s"
    },
    description: "High-contrast editorial framing. Utilizing minimal ambient room light to accentuate anatomical geometry and the intimate, reflective weight of silence."
  },
  {
    id: "05",
    title: "KINETIC",
    category: "Structural Intersections",
    year: "2025",
    image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80",
    camera: "Leica SL3",
    lens: "Vario-Elmarit-SL 24-70mm f/2.8",
    specs: {
      iso: "400",
      aperture: "f/2.8",
      shutter: "1/160s"
    },
    description: "A series dedicated to human motion inside brutalist concrete stairwells. The fleeting relationship between moving energy and immobile structural design."
  }
];

export const EXHIBITIONS: Exhibition[] = [
  {
    id: "ex-01",
    title: "Silent Monoliths & Ink States",
    location: "Zurich Art Fair, Switzerland",
    date: "October 2026"
  },
  {
    id: "ex-02",
    title: "Shadows in Reinforced Concrete",
    location: "Tokyo Photo Center, Japan",
    date: "January 2026"
  },
  {
    id: "ex-03",
    title: "Transient Light and Empty Frames",
    location: "Metropolitan Gallery, NY",
    date: "April 2025"
  },
  {
    id: "ex-04",
    title: "Analog Dust & Modern Geometry",
    location: "Galerie d'Art Moderne, Paris",
    date: "November 2024"
  }
];

export const EXPEDITIONS: ExpeditionItem[] = [
  {
    id: "exp-01",
    title: "Andean Ridges",
    location: "Patagonia, Argentina",
    image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "exp-02",
    title: "Submerged Forests",
    location: "Hokkaido, Japan",
    image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "exp-03",
    title: "Ethereal Canopies",
    location: "Redwoods, California",
    image: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "exp-04",
    title: "Suspended Silence",
    location: "Styria, Austria",
    image: "https://images.unsplash.com/photo-1470246973918-29a93221c455?auto=format&fit=crop&w=1200&q=80"
  }
];
