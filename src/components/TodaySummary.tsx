"use client";

import { AnimatePresence, motion } from "framer-motion";
import { MoodOption } from "@/lib/mood";

type TodaySummaryProps = {
  mood: MoodOption | null;
};

export function TodaySummary({ mood }: TodaySummaryProps) {
  return (
    <AnimatePresence mode="wait">
      {mood ? (
        <motion.div
          key={mood.id}
          initial={{ opacity: 0, y: 12, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -8, scale: 0.98 }}
          transition={{ type: "spring", stiffness: 400, damping: 28 }}
          className="overflow-hidden rounded-3xl bg-gradient-to-br from-[var(--toss-blue)] to-[#1B64DA] px-6 py-7 text-white shadow-[var(--shadow-card)]"
        >
          <p className="text-sm font-medium text-white/80">오늘의 기분</p>
          <div className="mt-3 flex items-center gap-4">
            <motion.span
              className="text-5xl"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 500, damping: 18, delay: 0.1 }}
            >
              {mood.emoji}
            </motion.span>
            <div>
              <p className="text-xl font-bold">{mood.label}</p>
              <p className="mt-0.5 text-sm text-white/75">{mood.description}</p>
            </div>
          </div>
        </motion.div>
      ) : (
        <motion.div
          key="empty"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="rounded-3xl border border-dashed border-[var(--border)] bg-white/60 px-6 py-8 text-center"
        >
          <p className="text-base font-semibold text-[var(--text-primary)]">
            오늘 기분을 골라주세요
          </p>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            하루에 하나만 기록할 수 있어요
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
