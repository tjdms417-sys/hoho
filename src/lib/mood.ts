export type MoodId = "great" | "good" | "okay" | "tired" | "sad";

export type MoodOption = {
  id: MoodId;
  emoji: string;
  label: string;
  description: string;
  color: string;
};

export type MoodEntry = {
  date: string;
  moodId: MoodId;
};

export const MOOD_OPTIONS: MoodOption[] = [
  {
    id: "great",
    emoji: "😄",
    label: "최고예요",
    description: "에너지가 넘치는 하루",
    color: "#3182F6",
  },
  {
    id: "good",
    emoji: "🙂",
    label: "좋아요",
    description: "무난하고 편안한 하루",
    color: "#34C759",
  },
  {
    id: "okay",
    emoji: "😐",
    label: "그냥 그래요",
    description: "특별한 일은 없었어요",
    color: "#8B95A1",
  },
  {
    id: "tired",
    emoji: "😔",
    label: "조금 힘들어요",
    description: "쉬고 싶은 마음이 들어요",
    color: "#FF9500",
  },
  {
    id: "sad",
    emoji: "😢",
    label: "많이 힘들어요",
    description: "혼자 버티지 않아도 돼요",
    color: "#FF3B30",
  },
];

export const STORAGE_KEY = "mood-diary-entries";

export function getTodayKey(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function formatDateLabel(dateKey: string): string {
  const [y, m, d] = dateKey.split("-").map(Number);
  const date = new Date(y, m - 1, d);
  const today = getTodayKey();
  const yesterday = getOffsetDateKey(-1);

  if (dateKey === today) return "오늘";
  if (dateKey === yesterday) return "어제";

  return date.toLocaleDateString("ko-KR", {
    month: "long",
    day: "numeric",
    weekday: "short",
  });
}

export function getOffsetDateKey(offsetDays: number): string {
  const date = new Date();
  date.setDate(date.getDate() + offsetDays);
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function getMoodById(id: MoodId): MoodOption {
  return MOOD_OPTIONS.find((m) => m.id === id) ?? MOOD_OPTIONS[2];
}

export function loadEntries(): MoodEntry[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as MoodEntry[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveEntries(entries: MoodEntry[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
}

export function upsertEntry(entries: MoodEntry[], entry: MoodEntry): MoodEntry[] {
  const next = entries.filter((e) => e.date !== entry.date);
  next.push(entry);
  return next.sort((a, b) => b.date.localeCompare(a.date));
}
