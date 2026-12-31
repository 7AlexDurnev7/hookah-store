"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Shield } from "lucide-react";

const STORAGE_KEY = "hook-age-gate";

type Phase = "checking" | "prompt" | "allowed" | "denied";

export function AgeGateModal({ children }: { children: React.ReactNode }) {
  const [phase, setPhase] = useState<Phase>("checking");

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);

    if (stored === "allowed") {
      setPhase("allowed");
      return;
    }

    if (stored === "denied") {
      setPhase("denied");
      return;
    }

    setPhase("prompt");
  }, []);

  useEffect(() => {
    const locked = phase !== "allowed";
    document.body.style.overflow = locked ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [phase]);

  function choose(next: "allowed" | "denied") {
    window.localStorage.setItem(STORAGE_KEY, next);
    setPhase(next);
  }

  return (
    <>
      {children}
      {phase !== "allowed" ? (
        <div className="fixed inset-0 z-50 bg-white/80 backdrop-blur-md">
          <AnimatePresence>
            {phase === "prompt" ? (
              <motion.div
                key="age-prompt"
                className="flex h-full items-center justify-center px-6"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                role="dialog"
                aria-modal="true"
                aria-labelledby="age-gate-title"
              >
                <motion.div
                  className="w-full max-w-md rounded-2xl border border-[#E4E4E7] bg-white p-8 shadow-lg shadow-black/5"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 12 }}
                  transition={{ duration: 0.28 }}
                >
                  <Shield className="text-[#111827]" size={28} aria-hidden="true" />
                  <p className="mt-6 text-xs tracking-[0.22em] text-[#52525B] uppercase">
                    18+
                  </p>
                  <h2
                    id="age-gate-title"
                    className="mt-3 text-3xl font-semibold tracking-tight text-[#111827]"
                  >
                    Витрина только для взрослых
                  </h2>
                  <p className="mt-3 text-sm leading-6 text-[#52525B]">
                    В каталоге кальяны, табак и комплектующие. Подтвердите, что вам
                    уже исполнилось 18 лет.
                  </p>
                  <div className="mt-8 flex flex-col gap-3">
                    <button
                      type="button"
                      className="rounded-full bg-[#111827] px-5 py-3 text-sm font-medium text-white hover:bg-[#1F2937]"
                      onClick={() => choose("allowed")}
                    >
                      Мне есть 18
                    </button>
                    <button
                      type="button"
                      className="rounded-full border border-[#E4E4E7] bg-white px-5 py-3 text-sm text-[#111827] hover:bg-[#F8F9FA]"
                      onClick={() => choose("denied")}
                    >
                      Мне нет 18
                    </button>
                  </div>
                </motion.div>
              </motion.div>
            ) : null}
            {phase === "denied" ? (
              <motion.div
                key="age-denied"
                className="flex h-full items-center justify-center px-6"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                role="dialog"
                aria-modal="true"
                aria-labelledby="age-denied-title"
              >
                <div className="w-full max-w-md rounded-2xl border border-[#E4E4E7] bg-white p-8 text-center shadow-lg shadow-black/5">
                  <h2
                    id="age-denied-title"
                    className="text-3xl font-semibold tracking-tight text-[#111827]"
                  >
                    Доступ закрыт
                  </h2>
                  <p className="mt-3 text-sm leading-6 text-[#52525B]">
                    Этот каталог предназначен для посетителей старше 18 лет.
                  </p>
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>
      ) : null}
    </>
  );
}
