/**
 * Lightweight, zero-backend visitor counter for static sites (GitHub Pages).
 * Uses CounterAPI (https://api.counterapi.dev) for real cross-device global counts
 * (Total visits + Today's visits) with sessionStorage de-duplication and a safe
 * localStorage fallback when offline.
 */

export interface VisitStats {
  total: number;
  today: number;
  isLive: boolean;
}

const NAMESPACE = 'luyenchudephoangque-com';
const TOTAL_KEY = 'visits-total';
const SESSION_FLAG = 'cdhq_visit_counted_v1';
const LOCAL_CACHE_KEY = 'cdhq_visit_cache_v1';

function getTodayKey(): string {
  const now = new Date();
  const yyyy = now.getFullYear();
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const dd = String(now.getDate()).padStart(2, '0');
  return `visits-${yyyy}-${mm}-${dd}`;
}

async function fetchCounter(key: string, increment: boolean): Promise<number | null> {
  const url = increment
    ? `https://api.counterapi.dev/v1/${NAMESPACE}/${key}/up`
    : `https://api.counterapi.dev/v1/${NAMESPACE}/${key}`;
  try {
    const ctrl = new AbortController();
    const timer = window.setTimeout(() => ctrl.abort(), 4500);
    const res = await fetch(url, { signal: ctrl.signal, cache: 'no-store' });
    window.clearTimeout(timer);
    if (!res.ok) return null;
    const data = (await res.json()) as { count?: number };
    return typeof data.count === 'number' ? data.count : null;
  } catch {
    return null;
  }
}

function readLocalFallback(): { total: number; today: number; date: string } {
  const todayStr = getTodayKey();
  try {
    const raw = localStorage.getItem(LOCAL_CACHE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as { total?: number; today?: number; date?: string };
      return {
        total: typeof parsed.total === 'number' ? parsed.total : 1,
        today: parsed.date === todayStr && typeof parsed.today === 'number' ? parsed.today : 1,
        date: todayStr,
      };
    }
  } catch {
    // ignore storage errors
  }
  return { total: 1, today: 1, date: todayStr };
}

function writeLocalFallback(total: number, today: number): void {
  try {
    localStorage.setItem(
      LOCAL_CACHE_KEY,
      JSON.stringify({ total, today, date: getTodayKey() })
    );
  } catch {
    // ignore storage errors
  }
}

export async function trackAndLoadVisits(): Promise<VisitStats> {
  const todayKey = getTodayKey();
  let shouldIncrement = true;
  try {
    if (sessionStorage.getItem(SESSION_FLAG) === todayKey) {
      shouldIncrement = false;
    }
  } catch {
    // ignore
  }

  const [totalRemote, todayRemote] = await Promise.all([
    fetchCounter(TOTAL_KEY, shouldIncrement),
    fetchCounter(todayKey, shouldIncrement),
  ]);

  if (totalRemote !== null) {
    const total = Math.max(1, totalRemote);
    const today = todayRemote !== null ? Math.max(1, todayRemote) : 1;
    try {
      sessionStorage.setItem(SESSION_FLAG, todayKey);
    } catch {
      // ignore
    }
    writeLocalFallback(total, today);
    return { total, today, isLive: true };
  }

  // Offline / blocked fallback
  const local = readLocalFallback();
  if (shouldIncrement) {
    local.total += 1;
    local.today += 1;
    try {
      sessionStorage.setItem(SESSION_FLAG, todayKey);
    } catch {
      // ignore
    }
    writeLocalFallback(local.total, local.today);
  }
  return { total: local.total, today: local.today, isLive: false };
}
