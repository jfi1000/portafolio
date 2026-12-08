import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

type Props = {
  email: string;
  phone: string;
};

export default function ContactReveal({ email, phone }: Props) {
  const [showEmail, setShowEmail] = useState(false);
  const [showPhone, setShowPhone] = useState(false);
  const reduceMotion = useReducedMotion();

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <div className="border border-border bg-surface p-5">
        <p className="text-xs font-black uppercase tracking-wide text-ember">
          Correo
        </p>
        <AnimatePresence mode="wait" initial={false}>
          {showEmail ? (
            <motion.a
              key="email"
              href={`mailto:${email}`}
              initial={reduceMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0 }}
              className="mt-3 inline-flex min-h-11 items-center text-lg font-bold text-foreground underline decoration-coral underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {email}
            </motion.a>
          ) : (
            <motion.button
              key="email-btn"
              type="button"
              initial={reduceMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0 }}
              className="pressable mt-3 inline-flex min-h-11 items-center border border-foreground/35 px-4 text-sm font-bold text-foreground transition-colors duration-150 hover:bg-foreground hover:text-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              onClick={() => setShowEmail(true)}
            >
              Mostrar
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      <div className="border border-border bg-surface p-5">
        <p className="text-xs font-black uppercase tracking-wide text-ember">
          Teléfono fijo
        </p>
        <AnimatePresence mode="wait" initial={false}>
          {showPhone ? (
            <motion.a
              key="phone"
              href={`tel:+52${phone.replace(/\s+/g, "")}`}
              initial={reduceMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0 }}
              className="mt-3 inline-flex min-h-11 items-center text-lg font-bold text-foreground underline decoration-coral underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {phone}
            </motion.a>
          ) : (
            <motion.button
              key="phone-btn"
              type="button"
              initial={reduceMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0 }}
              className="pressable mt-3 inline-flex min-h-11 items-center border border-foreground/35 px-4 text-sm font-bold text-foreground transition-colors duration-150 hover:bg-foreground hover:text-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              onClick={() => setShowPhone(true)}
            >
              Mostrar
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
