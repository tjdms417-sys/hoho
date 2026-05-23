"use client";

import { motion } from "framer-motion";
import { MoodHistory } from "@/components/MoodHistory";
import { MoodPicker } from "@/components/MoodPicker";
import { TodaySummary } from "@/components/TodaySummary";
import { useMoodDiary } from "@/hooks/useMoodDiary";

function formatHeaderDate() {
  return new Date().toLocaleDateString("ko-KR", {
    year: "numeric",
    month: "long",
    day: "numeric",
    weekday: "long",
  });
}

export default function Home() {
  const { entries, hydrated, todayEntry, todayMood, selectMood } = useMoodDiary();

  return (
    <div className="mx-auto min-h-dvh max-w-md">
      <header className="sticky top-0 z-10 bg-[var(--surface)]/90 px-5 pb-2 pt-8 backdrop-blur-md">
        <motion.p
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-xs font-medium text-[var(--text-secondary)]"
        >
          {formatHeaderDate()}
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="mt-1 text-[26px] font-bold tracking-tight text-[var(--text-primary)]"
        >
          오늘, 어떤 하루였나요?
        </motion.h1>
      </header>

      <main className="flex flex-col gap-6 px-5 pb-12">
        <section>
          <TodaySummary mood={hydrated ? todayMood : null} />
        </section>

        <section>
          <h2 className="mb-3 text-sm font-semibold text-[var(--text-secondary)]">
            기분 선택
          </h2>
          {hydrated ? (
            <MoodPicker
              selectedId={todayEntry?.moodId}
              onSelect={selectMood}
            />
          ) : (
            <div className="grid h-[120px] grid-cols-5 gap-2">
              {Array.from({ length: 5 }).map((_, i) => (
                <div
                  key={i}
                  className="animate-pulse rounded-2xl bg-white"
                />
              ))}
            </div>
          )}
        </section>

        <section>
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-[var(--text-secondary)]">
              지난 기록
            </h2>
            {entries.length > 0 && (
              <span className="text-xs text-[var(--text-secondary)]">
                {entries.length}일
              </span>
            )}
          </div>
          {hydrated && <MoodHistory entries={entries} />}
        </section>
      </main>
    </div>
  );
}
