"use client";

import { motion } from "framer-motion";
import { MOOD_OPTIONS, MoodId } from "@/lib/mood";

type MoodPickerProps = {
  selectedId?: MoodId;
  onSelect: (id: MoodId) => void;
};

export function MoodPicker({ selectedId, onSelect }: MoodPickerProps) {
  return (
    <div className="grid grid-cols-5 gap-2">
      {MOOD_OPTIONS.map((mood, index) => {
        const isSelected = selectedId === mood.id;
        return (
          <motion.button
            key={mood.id}
            type="button"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: index * 0.05,
              type: "spring",
              stiffness: 400,
              damping: 28,
            }}
            whileTap={{ scale: 0.92 }}
            onClick={() => onSelect(mood.id)}
            className={`group flex flex-col items-center gap-2 rounded-2xl px-1 py-4 transition-colors ${
              isSelected
                ? "bg-[var(--toss-blue-soft)] ring-2 ring-[var(--toss-blue)]"
                : "bg-white hover:bg-[var(--surface-hover)]"
            }`}
            aria-pressed={isSelected}
            aria-label={`${mood.label} 선택`}
          >
            <motion.span
              className="text-3xl leading-none"
              animate={{
                scale: isSelected ? 1.15 : 1,
                rotate: isSelected ? [0, -8, 8, 0] : 0,
              }}
              transition={{ type: "spring", stiffness: 500, damping: 20 }}
            >
              {mood.emoji}
            </motion.span>
            <span
              className={`text-[11px] font-semibold leading-tight ${
                isSelected ? "text-[var(--toss-blue)]" : "text-[var(--text-secondary)]"
              }`}
            >
              {mood.label}
            </span>
          </motion.button>
        );
      })}
    </div>
  );
}
