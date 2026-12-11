import rawCatalog from './generated_catalog.json';

export type VideoCategory =
  | 'all'
  | 'talking-head'
  | 'motion'
  | 'storytelling'
  | 'stickman'
  | 'brand-3d';

export interface PortfolioVideo {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<VideoCategory, 'all'>;
  categoryLabel: string;
  styleTag: string;
  duration: string;
  fps: string;
  videoUrl: string;
  posterUrl: string;
  heroVideoUrl?: string;
  beforeVideoUrl?: string;
  beforePosterUrl?: string;
  accent: string;
  description: string;
  highlights: string[];
  featuredOrder?: 1 | 2 | 3 | null;
  origin?: 'original' | 'applied';
}

export interface ServiceItem {
  id: string;
  badge: string;
  title: string;
  description: string;
  metrics: string[];
  spanClass: string;
  accentColor: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface FaqItem {
  q: string;
  a: string;
}

type RawCatalogEntry = {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<VideoCategory, 'all'>;
  categoryLabel: string;
  styleTag: string;
  duration: string;
  fps: string;
  videoUrl: string;
  posterUrl: string;
  heroVideoUrl?: string;
  beforeVideoUrl?: string;
  beforePosterUrl?: string;
  accent: string;
  featuredOrder?: 1 | 2 | 3 | null;
  origin?: 'original' | 'applied';
};

// Custom Domain Cloudflare R2 APAC CDN (anti-blokir ISP Indonesia + unlimited bandwidth Rp 0)
export const MEDIA_BASE_URL = (
  import.meta.env.VITE_MEDIA_BASE_URL ?? 'https://media.lostamasta.web.id'
).replace(/\/$/, '');
const withMediaBase = (url?: string) => (url ? `${MEDIA_BASE_URL}${url}` : undefined);

const typedCatalog = rawCatalog as RawCatalogEntry[];
const talkingHeadCount = typedCatalog.filter((v) => v.category === 'talking-head').length;

/**
 * ============================================================================
 * KONFIGURASI PRIBADI — Cukup ubah bagian ini buat ganti WA, Email, atau IG!
 * ============================================================================
 */
export const SITE_CONFIG = {
  creatorName: 'Losta Masta',
  role: 'Short-Form Video Editor & Motion Designer',
  availabilityBadge: 'Open Slot Client · 60fps Fast Turnaround',
  whatsappNumber: '6283122866975', // 083122866975
  email: 'lostamasta.com@gmail.com',
  instagramHandle: '@lostamasta',
  instagramUrl: 'https://instagram.com',
  location: 'Indonesia · Remote Friendly',
  stats: [
    { value: `${typedCatalog.length}`, label: 'Karya Video Nyata' },
    { value: `${talkingHeadCount}`, label: 'Before / After RAW' },
    { value: '32+', label: 'Gaya Animasi & Stickman' },
    { value: '60fps', label: 'Output Tajam Siap Upload' },
  ],
};

export function buildWhatsAppLink(customMessage: string): string {
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(customMessage)}`;
}

export const CATEGORY_TABS: { id: VideoCategory; label: string }[] = [
  { id: 'all', label: 'Semua Karya' },
  { id: 'talking-head', label: 'Talking-Head (Before/After)' },
  { id: 'motion', label: 'Motion Sederhana' },
  { id: 'storytelling', label: 'Cinematic Animasi' },
  { id: 'stickman', label: 'Stickman Drama' },
  { id: 'brand-3d', label: 'Brand, Produk & 3D' },
];

export const MARQUEE_STYLES = [
  'Talking-Head Before / After RAW',
  'Behind-Head Depth Cutout',
  'Motion Sederhana & Bento',
  '3D Smartphone & UI Showcase',
  'Cinematic Volumetric Lighting',
  'Stickman Micro-Drama 60fps',
  'Commercial Brand & F&B Promo',
  'Full Foley SFX & Audio Mix',
];

const CATEGORY_COPY: Record<
  Exclude<VideoCategory, 'all'>,
  { description: string; highlights: string[] }
> = {
  'talking-head': {
    description:
      'Diedit langsung dari footage RAW kamera/HP. Bandingkan sendiri mode Split Before/After di sebelah — mulai dari cut jeda, behind-head text, B-roll, sampai foley SFX & mixing suara.',
    highlights: ['Ada Before/After RAW', 'Caption 1 Baris Tajam', 'Clean Foley & BGM Mix'],
  },
  motion: {
    description:
      'Gaya motion sederhana yang bersih untuk konten edukasi, AI, bisnis, dan penjelasan produk. Semua warna tema, ikon, dan animasi karakter bisa disesuaikan 100% dengan brand kamu.',
    highlights: ['60fps Smooth Motion', 'Bisa Custom Warna Brand', 'Zero-Blur Typography'],
  },
  storytelling: {
    description:
      'Visual storytelling dengan pencahayaan volumetrik, bayangan berlapis, dan pergerakan kamera sinematik 60fps — cocok untuk kanal faceless, dakwah, dan cerita reflektif ber-retensi tinggi.',
    highlights: ['Volumetric Lighting', '3D Rim Shading', 'Cinematic Pacing'],
  },
  stickman: {
    description:
      'Animasi karakter stickman 2-segmen yang luwes dan ekspresif lengkap dengan properti bergerak serta latar ruangan bertekstur. Format ringan yang gampang viral di Reels, TikTok, dan Shorts.',
    highlights: ['Fluid Stickman Rig', 'Ekspresi & Properti Hidup', 'Retensi Tinggi'],
  },
  'brand-3d': {
    description:
      'Video komersial pilihan untuk brand, produk F&B, event, hingga storytelling 3D. Dirancang supaya pesan jualan tersampaikan cepat tanpa terasa seperti iklan kaku.',
    highlights: ['Commercial & Brand Ready', '3D / B-Roll Showcase', 'Safe-Zone Reels & TikTok'],
  },
};

export const PORTFOLIO_VIDEOS: PortfolioVideo[] = typedCatalog.map((item) => {
  const meta = CATEGORY_COPY[item.category];
  return {
    ...item,
    videoUrl: withMediaBase(item.videoUrl)!,
    posterUrl: withMediaBase(item.posterUrl)!,
    heroVideoUrl: withMediaBase(item.heroVideoUrl),
    beforeVideoUrl: withMediaBase(item.beforeVideoUrl),
    beforePosterUrl: withMediaBase(item.beforePosterUrl),
    description: meta.description,
    highlights: meta.highlights,
  };
});

export const SERVICES: ServiceItem[] = [
  {
    id: 'svc-talking-head',
    badge: '01 · BEFORE / AFTER RAW',
    title: 'Talking-Head untuk Kreator & Founder',
    description:
      'Kamu cukup rekam pakai HP atau kamera. Aku beresin cut jeda napas, behind-head text, kartu B-roll yang nyambung sama ucapan, sampai mixing audio & SFX — semua bisa kamu cek langsung bedanya di mode Before/After.',
    metrics: [`${talkingHeadCount} Video Before/After`, 'Behind-Head Cutout', 'Audio Bersih & Jelas'],
    spanClass: 'md:col-span-7',
    accentColor: '#E6BE6C',
  },
  {
    id: 'svc-motion',
    badge: '02 · EDUKASI, AI & BISNIS',
    title: 'Motion Sederhana & Explainer',
    description:
      'Bikin materi yang tadinya panjang jadi gampang dipahami lewat Bento card, mockup HP 3D, papan tulis, sampai maskot karakter custom yang bisa diganti warna sesuai brand kamu.',
    metrics: ['16+ Gaya Motion', 'Custom Maskot PNG', 'Teks Tajam 0 Blur'],
    spanClass: 'md:col-span-5',
    accentColor: '#38BDF8',
  },
  {
    id: 'svc-storytelling',
    badge: '03 · FACELESS & MICRO-DRAMA',
    title: 'Cinematic Animasi & Stickman',
    description:
      'Mau bangun akun faceless yang punya ciri khas visual kuat? Pilih dari koleksi gaya pencahayaan dramatis, siluet rim-light, sampai micro-drama stickman 60fps yang halus.',
    metrics: ['Volumetric Lighting', 'Stickman Bone Rig', 'Sinkron Narasi 1:1'],
    spanClass: 'md:col-span-5',
    accentColor: '#F59E0B',
  },
  {
    id: 'svc-brand3d',
    badge: '04 · JUALAN, EVENT & 3D',
    title: 'Video Brand, Produk & Animasi 3D',
    description:
      'Dari video promo F&B, event, iklan produk UMKM, sampai cerita karakter 3D lokal — aku bantu bungkus dengan ritme cepat dan struktur hook yang langsung bikin orang melirik.',
    metrics: ['F&B & Event Promo', '3D Character Story', 'Format 9:16 Ready-Post'],
    spanClass: 'md:col-span-7',
    accentColor: '#34D399',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'Kirim RAW / Naskah',
    description: 'Kirim aja link Google Drive atau langsung chat WA. Nggak perlu repot ngatur format teknis.',
  },
  {
    step: '02',
    title: 'Pilih Gaya Referensi',
    description: 'Tunjuk video mana di portofolio ini yang paling kamu suka, atau kirim referensi sendiri.',
  },
  {
    step: '03',
    title: 'Aku Edit 60fps + SFX',
    description: 'Aku garap cutting, motion, caption 1 baris tajam, transisi, sampai foley SFX & BGM.',
  },
  {
    step: '04',
    title: 'Preview & Siap Upload',
    description: 'Aku kirim preview-nya. Kalau ada detail yang mau dipoles tinggal bilang, lalu terima file final 1080×1920.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    q: 'Kalau footage mentahku cuma direkam pakai HP, hasilnya tetap bisa rapi?',
    a: 'Bisa banget. Kamu bisa klik langsung mode Before/After di kategori Talking-Head — hampir semua berawal dari rekaman mentah biasa lalu aku rapikan framing, cut jeda, motion, dan audionya.',
  },
  {
    q: 'Gimana cara tau estimasi biaya untuk video saya?',
    a: 'Langsung chat pribadi aja via WhatsApp sambil kirim contoh gaya yang disuka dan kira-kira durasi/jumlah videonya. Aku langsung kasih estimasi yang jelas sesuai kebutuhanmu.',
  },
  {
    q: 'Warna, font, atau gaya animasi di portofolio bisa diubah ngikutin brand aku?',
    a: 'Bisa 100%. Semua gaya Motion Sederhana, Stickman, maupun Talking-Head di sini modular — palet warna, tipografi, sampai maskotnya bisa disesuaikan sama identitas akunmu.',
  },
  {
    q: 'Berapa lama pengerjaan 1 video biasanya?',
    a: 'Rata-rata 24–48 jam kerja sejak bahan mentah (RAW / naskah / VO) masuk. Kalau butuh lebih cepat untuk campaign atau event tertentu, bilang aja di awal biar aku atur slotnya.',
  },
];
