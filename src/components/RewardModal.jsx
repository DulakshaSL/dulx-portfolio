import { useEffect } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Gift } from "lucide-react";

/**
 * Festive mobile reward modal rendered via portal over the entire viewport.
 */
export default function RewardModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose?.();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  useEffect(() => {
    if (!open) return;

    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  if (typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="reward-modal-message"
          className="fixed inset-0 z-[9999] flex items-center justify-center p-5"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          {/* Backdrop */}
          <motion.button
            type="button"
            className="fixed inset-0 bg-black/80 backdrop-blur-md cursor-default border-0 p-0 m-0 w-full h-full"
            onClick={onClose}
            aria-label="Close reward message"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          {/* Modal Card */}
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 280, damping: 24 }}
            className="relative z-10 w-full max-w-sm overflow-hidden rounded-3xl border border-slate-700/80 bg-[#111625]/98 p-6 text-center shadow-[0_25px_60px_rgba(0,0,0,0.85)] backdrop-blur-2xl"
          >
            {/* Top gradient accent hairline */}
            <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber-400/60 via-indigo-400/60 to-transparent" />

            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-amber-400/35 bg-amber-500/15 text-amber-300 shadow-inner">
              <Gift className="h-6 w-6" />
            </div>

            <p
              id="reward-modal-message"
              className="text-base sm:text-lg font-semibold leading-relaxed text-slate-100"
            >
              ගිහින් රස්සාවක් කරපන් නිකන් ගන්න එනවා හුත්තා 😪
            </p>

            <motion.button
              type="button"
              onClick={onClose}
              whileHover={{ scale: 1.03, y: -1 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 320, damping: 24 }}
              className="
                mt-6 inline-flex w-full items-center justify-center rounded-xl
                bg-gradient-to-r from-[#4f46e5] to-[#4338ca] border border-indigo-400/40
                px-5 py-2.5 text-sm font-semibold text-white
                shadow-[0_4px_20px_rgba(79,70,229,0.35)]
                hover:border-indigo-300 hover:shadow-[0_6px_24px_rgba(99,102,241,0.5)]
                transition-[background-color,border-color,box-shadow,color] duration-300 cursor-pointer
              "
            >
              Hari ayye
            </motion.button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
