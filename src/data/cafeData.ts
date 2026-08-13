import { Track, Quote, MemoryPostcard, MenuItem } from '../types';

export const YOUTUBE_PLAYLIST_ID = "fsZFcX9OZaI";

export const TRACKS: Track[] = [
  {
    id: "t1",
    title: "Safarnama - Mountain Acoustic Reverie",
    artist: "Musafir Cafe Indie Ensemble",
    duration: "04:12",
    timestamp: 0,
    genre: "Indie Acoustic"
  },
  {
    id: "t2",
    title: "Kasol Pines & Morning Mist",
    artist: "Parvati Valley Session",
    duration: "03:45",
    timestamp: 252,
    genre: "Pahadi Ambient"
  },
  {
    id: "t3",
    title: "Upper Deck Train Whispers",
    artist: "IRCTC Sleeper Nostalgia",
    duration: "05:08",
    timestamp: 477,
    genre: "Lo-Fi Travel"
  },
  {
    id: "t4",
    title: "Kabira & Kulhad Chai (Live Unplugged)",
    artist: "Musafir Evening Jam",
    duration: "04:30",
    timestamp: 785,
    genre: "Acoustic Cover"
  },
  {
    id: "t5",
    title: "Night Starlight Over Old Manali",
    artist: "Chai & Guitar Collective",
    duration: "03:58",
    timestamp: 1055,
    genre: "Cinematic Acoustic"
  },
  {
    id: "t6",
    title: "Aao Milo Chhen - Campfire Echoes",
    artist: "Traveler Circle",
    duration: "04:40",
    timestamp: 1293,
    genre: "Folk Revival"
  }
];

export const ROTATING_QUOTES: Quote[] = [
  {
    id: "q1",
    hindiText: "सफ़र ख़ूबसूरत है मंज़िल से भी...",
    englishText: "The journey is more beautiful than the destination itself.",
    author: "Anonymous Traveler",
    context: "Overheard near Kasol riverside, 2018"
  },
  {
    id: "q2",
    hindiText: "जहाँ रास्ते ठहरते हैं और क़िस्से बनते हैं...",
    englishText: "Where roads take a pause, and lifelong stories are born.",
    author: "Musafir Cafe Diary",
    context: "Inscribed on the wooden pillar near table #3"
  },
  {
    id: "q3",
    englishText: "Chai in a clay kulhad tastes like home, no matter how many miles you have traveled.",
    author: "Unknown Wanderer",
    context: "Written on a train ticket stub"
  },
  {
    id: "q4",
    hindiText: "सफ़र में धूप तो होगी जो चल सको तो चलो...",
    englishText: "There will be sunshine along the path; walk if you can keep going.",
    author: "Nida Fazli",
    context: "Classic Ghazal Line"
  },
  {
    id: "q5",
    englishText: "Somewhere between 2 AM train cabin whispers and damp mountain air, we found who we were.",
    author: "Backpacker Logbook #12",
    context: "Himachal Express, Upper Berth"
  },
  {
    id: "q6",
    hindiText: "एक कप चाय, पुराना नग्मा और कुछ भूली बिसरी यादें...",
    englishText: "A cup of hot chai, an old melody, and memories long forgotten.",
    author: "Musafir Musings",
    context: "Monsoon Evening, Old Manali"
  }
];

export const INITIAL_POSTCARDS: MemoryPostcard[] = [
  {
    id: "p1",
    name: "Rohan & Siddharth",
    location: "Dharamshala",
    year: "October 2017",
    message: "Miss the ₹20 Maggi and the guy playing acoustic guitar till 3 AM. If you're reading this, order one extra Elaichi Chai for us!",
    stamp: "IRCTC SL 2017",
    color: "bg-amber-900/60"
  },
  {
    id: "p2",
    name: "Ananya",
    location: "Tosh Village",
    year: "Nov 2019",
    message: "Lost my wallet here, but found 3 lifelong friends who paid for my bus ticket to Delhi. Musafir Cafe is magic.",
    stamp: "HRTC BABA PASS",
    color: "bg-stone-900/60"
  },
  {
    id: "p3",
    name: "Dev",
    location: "Kalka Express",
    year: "Jan 2021",
    message: "Upper berth window seat, chilly wind, and this playlist on loop. Nothing beats nostalgic Pahadi chai.",
    stamp: "INDIAN RAILWAYS",
    color: "bg-yellow-950/60"
  }
];

export const CAFE_MENU: MenuItem[] = [
  {
    id: "m1",
    name: "Special Adrak-Elaichi Kulhad Chai",
    hindiName: "अदरक-इलायची कुल्हड़ चाय",
    price: "₹25",
    description: "Brewed slow with freshly crushed ginger, green cardamom, and full-cream buffalo milk served in clay pot.",
    icon: "Coffee",
    tag: "Bestseller"
  },
  {
    id: "m2",
    name: "Pahadi Cheese Butter Maggi",
    hindiName: "पहाड़ी चीज़ बटर मैगी",
    price: "₹60",
    description: "Classic 2-minute noodles cooked with chopped mountain chillies, butter, grated amul cheese, and secret spices.",
    icon: "Flame",
    tag: "Must Try"
  },
  {
    id: "m3",
    name: "Cinnamon Gur Toast (Jaggery)",
    hindiName: "गुड़-दालचीनी टोस्ट",
    price: "₹40",
    description: "Thick sliced local bakery bread roasted crisp with homemade white butter, organic jaggery, and cinnamon.",
    icon: "Wheat",
  },
  {
    id: "m4",
    name: "Vintage Cassette Tape Rental",
    hindiName: "कैसेट टेप प्लेबैक",
    price: "Free",
    description: "Pick any vintage cassette from our shelf (Silk Route, Lucky Ali, Junoon, RD Burman) and play on table deck.",
    icon: "Disc",
    tag: "Nostalgia"
  },
  {
    id: "m5",
    name: "Blank Postcard to Home",
    hindiName: "घर के नाम पोस्टकार्ड",
    price: "₹10",
    description: "Write a letter to your future self or loved one. Drop it in our wooden mailbox — we post it at month end!",
    icon: "Mail",
  }
];

export const AUTHENTIC_LABELS = [
  { text: "KASOL - TOSH ROUTE", icon: "MapPin" },
  { text: "WAITING LIST WL #42", icon: "Ticket" },
  { text: "HUMSAFAR NIGHT BUS", icon: "Bus" },
  { text: "KULHAD CHAI ₹20", icon: "Coffee" },
  { text: "TEMP 18°C • MISTY RAIN", icon: "CloudRain" },
  { text: "RADIO 93.5 RETRO HITS", icon: "Radio" }
];
