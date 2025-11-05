export type CoverItem = {
  id?: string | number;
  title?: string; name?: string;
  image?: string; coverImage?: string; photo?: string; thumbnail?: string;
  tags?: string[];
} & Record<string, any>;

const HAIRCUT_POOL = [
  'https://images.unsplash.com/photo-1512690459411-b9245edf36d2?q=80&w=1400&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1400&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1500839941678-aae14dbfae9a?q=80&w=1400&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1508615070457-7baeba4003a1?q=80&w=1400&auto=format&fit=crop',
];

const BEARD_POOL = [
  'https://images.unsplash.com/photo-1503951458645-643d53bfd90f?q=80&w=1400&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1517838207424-1be3391a0dad?q=80&w=1400&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=1400&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1528701800489-20be3c2ea4f0?q=80&w=1400&auto=format&fit=crop',
];

const hash = (s: string) => { let h = 0; for (let i=0;i<s.length;i++){ h=((h<<5)-h)+s.charCodeAt(i); h|=0; } return Math.abs(h); };

const poolByCategory = (item: CoverItem) => {
  const title = (item?.title || item?.name || '').toLowerCase();
  const tags = (item?.tags || []).map(t => String(t).toLowerCase());
  if (tags.some(t => t.includes('борода') || t.includes('барбер') || t.includes('barber') || t.includes('beard'))) return BEARD_POOL;
  if (title.includes('beard') || title.includes('barber')) return BEARD_POOL;
  return HAIRCUT_POOL;
};

export const pickCover = (item: CoverItem): string => {
  const provided = item?.image || item?.coverImage || item?.photo || item?.thumbnail;
  if (provided) return String(provided);
  const pool = poolByCategory(item);
  const key = String(item?.id ?? item?.title ?? item?.name ?? 'fallback');
  const idx = hash(key) % pool.length;
  return pool[idx];
};
