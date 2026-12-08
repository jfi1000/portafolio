import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

export type ProjectCard = {
  id: string;
  title: string;
  description: string;
  categories: string[];
  tags: string[];
  url?: string;
  imageUrl?: string;
};

type Props = {
  filters: readonly string[];
  projects: ProjectCard[];
};

export default function ProjectGrid({ filters, projects }: Props) {
  const [active, setActive] = useState<string>("Todos");
  const reduceMotion = useReducedMotion();

  const visible = useMemo(() => {
    if (active === "Todos") return projects;
    return projects.filter((project) => project.categories.includes(active));
  }, [active, projects]);

  return (
    <div>
      <div
        className="mb-10 flex flex-wrap gap-2"
        role="tablist"
        aria-label="Filtrar proyectos"
      >
        {filters.map((filter) => {
          const selected = active === filter;
          return (
            <button
              key={filter}
              type="button"
              role="tab"
              aria-selected={selected}
              className={`pressable min-h-11 border px-4 text-sm font-bold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                selected
                  ? "border-foreground bg-foreground text-background"
                  : "border-border text-muted-foreground hover:border-foreground hover:text-foreground"
              }`}
              onClick={() => setActive(filter)}
            >
              {filter}
            </button>
          );
        })}
      </div>

      <motion.ul
        layout
        className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3"
        aria-live="polite"
      >
        <AnimatePresence mode="popLayout">
          {visible.map((project) => (
            <motion.li
              key={project.id}
              layout={!reduceMotion}
              initial={false}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, scale: 0.98 }}
              transition={{ duration: reduceMotion ? 0 : 0.28 }}
              className="flex flex-col border border-border bg-surface"
            >
              <div className="relative aspect-[16/10] overflow-hidden border-b border-border bg-mist">
                {project.imageUrl ? (
                  <img
                    src={project.imageUrl}
                    alt=""
                    className="h-full w-full object-cover"
                    loading="lazy"
                    decoding="async"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-3 px-6 text-center">
                    <span
                      className="inline-flex h-12 w-12 items-center justify-center bg-coral font-display text-xl text-ink"
                      aria-hidden="true"
                    >
                      {project.title.slice(0, 1)}
                    </span>
                    <p className="font-display text-lg leading-tight tracking-tight text-foreground/80">
                      {project.title}
                    </p>
                  </div>
                )}
              </div>

              <div className="flex flex-1 flex-col p-5">
                <p className="text-xs font-black uppercase tracking-wide text-ember">
                  {project.categories.join(" · ")}
                </p>
                <h3 className="mt-2 text-xl font-black tracking-tight">
                  {project.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {project.description}
                </p>
                <ul className="mt-4 flex flex-wrap gap-2" aria-label="Etiquetas">
                  {project.tags.map((tag) => (
                    <li
                      key={tag}
                      className="border border-border px-2.5 py-1 text-xs font-bold text-muted-foreground"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
                {project.url ? (
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pressable mt-5 inline-flex min-h-11 w-fit items-center border border-foreground/35 px-4 text-sm font-bold text-foreground transition-colors duration-150 hover:bg-foreground hover:text-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    Ver sitio
                  </a>
                ) : null}
              </div>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </div>
  );
}
