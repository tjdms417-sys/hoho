"use client";

import { motion } from "framer-motion";
import {
  formatDateLabel,
  getMoodById,
  getTodayKey,
  MoodEntry,
} from "@/lib/mood";

type MoodHistoryProps = {
  entries: MoodEntry[];
};

export function MoodHistory({ entries }: MoodHistoryProps) {
  const recent = entries.filter((e) => e.date !== getTodayKey()).slice(0, 14);

  if (recent.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="rounded-2xl bg-white px-5 py-10 text-center"
      >
        <p className="text-sm text-[var(--text-secondary)]">
          기록이 쌓이면 여기에 보여드릴게요
        </p>
      </motion.div>
    );
  }

  return (
    <ul className="flex flex-col gap-2">
      {recent.map((entry, index) => {
        const mood = getMoodById(entry.moodId);
        return (
          <motion.li
            key={entry.date}
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.04, type: "spring", stiffness: 300, damping: 30 }}
            className="flex items-center gap-4 rounded-2xl bg-white px-4 py-3.5"
          >
            <span className="text-2xl">{mood.emoji}</span>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-[var(--text-primary)]">
                {formatDateLabel(entry.date)}
              </p>
              <p className="text-xs text-[var(--text-secondary)]">{mood.label}</p>
            </div>
            <span
              className="h-2 w-2 shrink-0 rounded-full"
              style={{ backgroundColor: mood.color }}
            />
          </motion.li>
        );
      })}
    </ul>
  );
}
