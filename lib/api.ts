export type HeroContent = {
  kicker: string;
  title: string;
  subtitle: string;
  primaryCtaLabel: string;
  primaryCtaUrl: string;
  secondaryCtaLabel: string;
  secondaryCtaUrl: string;
};

export type Statistic = {
  value: string;
  label: string;
  description: string;
};

export type Program = {
  title: string;
  summary: string;
  icon: string;
  accent: string;
};

export type Commitment = {
  title: string;
  summary: string;
};

export type LandingContent = {
  hero: HeroContent;
  statistics: Statistic[];
  programs: Program[];
  commitments: Commitment[];
};

export type CulturalEvent = {
  title: string;
  summary: string;
  category: string;
  location: string;
  mode: string;
  startAt: string;
  endAt: string;
  registrationUrl: string;
  featured: boolean;
};

type ContentResponse = {
  hero: HeroContent | null;
  statistics: Statistic[];
  programs: Program[];
  commitments: Commitment[];
};

type EventsResponse = {
  events: CulturalEvent[];
};

const isoDaysFromNow = (days: number, hour: number) => {
  const date = new Date();
  date.setDate(date.getDate() + days);
  date.setHours(hour, 0, 0, 0);
  return date.toISOString();
};

const fallbackContent: LandingContent = {
  hero: {
    kicker: 'Portal layanan budaya Indonesia',
    title: 'Merawat Budaya, Menghidupkan Masa Depan',
    subtitle:
      'Kanal informasi dan kolaborasi untuk pelindungan, pengembangan, pembinaan, dan pemanfaatan kebudayaan di seluruh Indonesia.',
    primaryCtaLabel: 'Jelajahi Program',
    primaryCtaUrl: '#program',
    secondaryCtaLabel: 'Lihat Agenda',
    secondaryCtaUrl: '#agenda',
  },
  statistics: [
    { value: '38', label: 'provinsi terjangkau', description: 'Jejaring kerja budaya nasional' },
    { value: '1.200+', label: 'komunitas binaan', description: 'Kolaborasi lintas generasi' },
    { value: '350+', label: 'objek pemajuan', description: 'Tradisi, cagar budaya, dan kreativitas' },
    { value: '24/7', label: 'akses informasi', description: 'Layanan digital terpadu' },
  ],
  programs: [
    {
      title: 'Pelindungan Warisan',
      summary: 'Inventarisasi, konservasi, dan dokumentasi objek budaya agar tetap terjaga lintas generasi.',
      icon: '◈',
      accent: '#b45309',
    },
    {
      title: 'Pengembangan Ekosistem',
      summary: 'Penguatan kapasitas komunitas, pelaku budaya, museum, dan ruang kreatif daerah.',
      icon: '✦',
      accent: '#047857',
    },
    {
      title: 'Pembinaan Talenta',
      summary: 'Program edukasi, residensi, lokakarya, dan fasilitasi untuk seniman serta budayawan muda.',
      icon: '●',
      accent: '#7c3aed',
    },
    {
      title: 'Pemanfaatan Digital',
      summary: 'Digitalisasi arsip, kanal partisipasi publik, dan akses data budaya yang inklusif.',
      icon: '▲',
      accent: '#0369a1',
    },
  ],
  commitments: [
    {
      title: 'Terbuka',
      summary: 'Informasi program dan agenda disajikan dengan bahasa yang mudah dipahami publik.',
    },
    {
      title: 'Kolaboratif',
      summary: 'Masyarakat, komunitas, pemerintah daerah, dan dunia usaha dapat ikut serta dalam pemajuan budaya.',
    },
    {
      title: 'Berkelanjutan',
      summary: 'Setiap inisiatif diarahkan untuk menjaga kesinambungan pengetahuan, ruang, dan praktik budaya.',
    },
  ],
};

const fallbackEvents: CulturalEvent[] = [
  {
    title: 'Festival Harmoni Nusantara',
    summary: 'Pentas lintas budaya, pasar komunitas, dan pertunjukan musik tradisi-kontemporer.',
    category: 'Festival',
    location: 'Jakarta',
    mode: 'Hibrida',
    startAt: isoDaysFromNow(7, 9),
    endAt: isoDaysFromNow(7, 21),
    registrationUrl: '#daftar',
    featured: true,
  },
  {
    title: 'Lokakarya Digitalisasi Koleksi Museum',
    summary: 'Pelatihan praktik dokumentasi, metadata, dan publikasi digital untuk pengelola museum.',
    category: 'Pelatihan',
    location: 'Yogyakarta',
    mode: 'Luring',
    startAt: isoDaysFromNow(12, 8),
    endAt: isoDaysFromNow(12, 16),
    registrationUrl: '#daftar',
    featured: false,
  },
  {
    title: 'Dialog Publik: Bahasa Ibu di Ruang Digital',
    summary: 'Diskusi terbuka bersama pegiat bahasa, komunitas, dan akademisi tentang pelindungan bahasa daerah.',
    category: 'Dialog',
    location: 'Zoom dan kanal streaming',
    mode: 'Daring',
    startAt: isoDaysFromNow(18, 18),
    endAt: isoDaysFromNow(18, 20),
    registrationUrl: '#daftar',
    featured: false,
  },
];

async function fetchJson<T>(url: string): Promise<T | null> {
  try {
    const response = await fetch(url, { cache: 'no-store' });
    if (!response.ok) {
      return null;
    }
    return (await response.json()) as T;
  } catch {
    return null;
  }
}

function withFallbackList<T>(items: T[] | undefined, fallback: T[]) {
  return items && items.length > 0 ? items : fallback;
}

export async function getLandingData() {
  const contentBaseUrl = process.env.CONTENT_API_URL ?? 'http://localhost:8001';
  const eventsBaseUrl = process.env.EVENTS_API_URL ?? 'http://localhost:8002';

  const [contentPayload, eventsPayload] = await Promise.all([
    fetchJson<ContentResponse>(`${contentBaseUrl}/api/content/home/`),
    fetchJson<EventsResponse>(`${eventsBaseUrl}/api/events/upcoming/`),
  ]);

  const content: LandingContent = {
    hero: contentPayload?.hero ?? fallbackContent.hero,
    statistics: withFallbackList(contentPayload?.statistics, fallbackContent.statistics),
    programs: withFallbackList(contentPayload?.programs, fallbackContent.programs),
    commitments: withFallbackList(contentPayload?.commitments, fallbackContent.commitments),
  };

  return {
    content,
    events: withFallbackList(eventsPayload?.events, fallbackEvents),
    usingFallback: !contentPayload || !eventsPayload,
  };
}
