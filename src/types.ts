export interface Track {
  id: string;
  title: string;
  artist: string;
  duration: string;
  timestamp: number; // in seconds inside the youtube playlist/video
  genre: string;
}

export interface Quote {
  id: string;
  hindiText?: string;
  englishText: string;
  author: string;
  context?: string;
}

export interface MemoryPostcard {
  id: string;
  name: string;
  location: string;
  year: string;
  message: string;
  stamp: string;
  color: string;
}

export interface MenuItem {
  id: string;
  name: string;
  hindiName: string;
  price: string;
  description: string;
  icon: string;
  tag?: string;
}
