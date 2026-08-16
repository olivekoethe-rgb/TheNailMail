export type HandPhoto = { name: string; dataUrl: string };

export type CustomOptions = {
  shape: string;
  length: string;
  notes: string;
  photoName?: string;
  photoDataUrl?: string;
  handPhotos?: HandPhoto[];
};

export type CartItem = {
  slug: string;
  qty: number;
  custom?: CustomOptions;
  handPhotos?: HandPhoto[];
};

const STORAGE_KEY = "nailmail_cart";

export function getCart(): CartItem[] {
  if (typeof localStorage === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as CartItem[]) : [];
  } catch {
    return [];
  }
}

function saveCart(items: CartItem[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // localStorage full (e.g. large photos) — drop stored photos and retry once.
    const stripped = items.map((i) => ({
      ...i,
      handPhotos: undefined,
      custom: i.custom ? { ...i.custom, photoDataUrl: undefined, handPhotos: undefined } : undefined,
    }));
    localStorage.setItem(STORAGE_KEY, JSON.stringify(stripped));
    items = stripped;
  }
  window.dispatchEvent(new CustomEvent("cart:updated", { detail: { items } }));
}

export function addToCart(slug: string, qty = 1, handPhotos?: HandPhoto[]) {
  const items = getCart();
  const existing = items.find((i) => i.slug === slug && !i.custom);
  if (existing) {
    existing.qty += qty;
    if (handPhotos && handPhotos.length > 0) {
      existing.handPhotos = [...(existing.handPhotos ?? []), ...handPhotos];
    }
  } else {
    items.push({
      slug,
      qty,
      handPhotos: handPhotos && handPhotos.length > 0 ? handPhotos : undefined,
    });
  }
  saveCart(items);
}

export function addHandPhotosToItem(slug: string, photos: HandPhoto[]) {
  const items = getCart();
  const item = items.find((i) => i.slug === slug);
  if (!item || photos.length === 0) return;

  if (item.custom) {
    item.custom.handPhotos = [...(item.custom.handPhotos ?? []), ...photos];
  } else {
    item.handPhotos = [...(item.handPhotos ?? []), ...photos];
  }
  saveCart(items);
}

export function addCustomToCart(custom: CustomOptions, qty = 1) {
  const items = getCart();
  const uniqueSlug = `custom-set-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
  items.push({ slug: uniqueSlug, qty, custom });
  saveCart(items);
}

export function updateQty(slug: string, qty: number) {
  let items = getCart();
  if (qty <= 0) {
    items = items.filter((i) => i.slug !== slug);
  } else {
    const existing = items.find((i) => i.slug === slug);
    if (existing) existing.qty = qty;
  }
  saveCart(items);
}

export function removeFromCart(slug: string) {
  const items = getCart().filter((i) => i.slug !== slug);
  saveCart(items);
}

export function clearCart() {
  saveCart([]);
}

export function cartCount(): number {
  return getCart().reduce((sum, i) => sum + i.qty, 0);
}
