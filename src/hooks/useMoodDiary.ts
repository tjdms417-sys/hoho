"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  getMoodById,
  getTodayKey,
  loadEntries,
  MoodEntry,
  MoodId,
  saveEntries,
  upsertEntry,
} from "@/lib/mood";

export function useMoodDiary() {
  const [entries, setEntries] = useState<MoodEntry[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setEntries(loadEntries());
    setHydrated(true);
  }, []);

  const todayKey = getTodayKey();
  const todayEntry = useMemo(
    () => entries.find((e) => e.date === todayKey),
    [entries, todayKey],
  );

  const selectMood = useCallback(
    (moodId: MoodId) => {
      const entry: MoodEntry = { date: todayKey, moodId };
      setEntries((prev) => {
        const next = upsertEntry(prev, entry);
        saveEntries(next);
        return next;
      });
    },
    [todayKey],
  );

  const todayMood = todayEntry ? getMoodById(todayEntry.moodId) : null;

  return {
    entries,
    hydrated,
    todayKey,
    todayEntry,
    todayMood,
    selectMood,
  };
}
