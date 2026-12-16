import { useRef, useState, useCallback } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ArrowLeft, ArrowRight } from "lucide-react";

/**
 * Drop-in replacement for your PROJECTS CARDS grid.
 * Usage:  <ProjectsRail projects={projects} />
 * (Keep your section header / MotionIn / SectionLabel exactly as they are.)
 */

const LONG_TEXT = 150; // descriptions longer than this get a "Read more" toggle

function ProjectCard({ project, index, activeIndex, setActiveIndex, reduce }) {
    const [open, setOpen] = useState(false); // manual toggle (touch devices)
    const isActive = activeIndex === index;
    const someoneActive = activeIndex !== null;
    const dimmed = someoneActive && !isActive;
    const isLong = project.description.length > LONG_TEXT;
    const expanded = isLong && (isActive || open);

    return (
        <motion.article
            data-testid={`card-project-${index}`}
            className="project-card relative flex h-[560px] w-[84vw] shrink-0 snap-start flex-col overflow-hidden border border-[#293342]/20 p-6 sm:w-[46vw] lg:w-[calc((100%-2.5rem)/2.5)]"
            style={{ backgroundColor: project.color, transformOrigin: "50% 100%" }}
            // pop-up entrance
            initial={reduce ? false : { opacity: 0, y: 70, scale: 0.9 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
                duration: 0.7,
                delay: Math.min(index, 3) * 0.08,
                ease: [0.22, 1, 0.36, 1],
            }}
            // focus / hover state
            onMouseEnter={() => setActiveIndex(index)}
            onFocus={() => setActiveIndex(index)}
            onTouchStart={() => setActiveIndex(index)}
        >
            {/* inner wrapper handles hover lift + dimming so it doesn't fight the entrance animation */}
            <motion.div
                className="flex h-full flex-col"
                animate={{
                    y: isActive && !reduce ? -6 : 0,
                    scale: isActive && !reduce ? 1.015 : 1,
                    filter: dimmed ? "blur(3px) grayscale(0.6)" : "blur(0px) grayscale(0)",
                }}
                transition={{ type: "spring", stiffness: 260, damping: 28 }}
            >
                {/* header */}
                <div className="flex items-start justify-between">
                    <span className="mono text-xs text-[#293342]/55">{project.number}</span>
                    <span className="mono text-[10px] uppercase tracking-[.15em] text-[#293342]/55">
                        {project.year}
                    </span>
                </div>

                {/* decorative shapes */}
                <motion.div
                    className="pointer-events-none absolute right-[-30px] top-10 h-44 w-44 rounded-full border-[22px] opacity-20"
                    style={{ borderColor: project.accent }}
                    animate={{ rotate: isActive && !reduce ? 20 : 0, scale: isActive ? 1.08 : 1 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                />
                <motion.div
                    className="pointer-events-none absolute right-10 top-20 h-24 w-24 border-2 opacity-60"
                    style={{ borderColor: project.accent }}
                    animate={{ rotate: isActive && !reduce ? 32 : 12 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                />

                {/* body */}
                <div className="relative mt-16 flex min-h-0 flex-1 flex-col">
                    <div className="eyebrow" style={{ color: project.accent }}>
                        {project.type}
                    </div>
                    <h3 className="display mt-2 text-4xl leading-[1] tracking-tight">{project.title}</h3>

                    {/* description: clamped by default, grows (and scrolls inside) when active */}
                    <motion.div
                        className="relative mt-3 min-h-0"
                        initial={false}
                        animate={{ maxHeight: expanded ? 210 : 96 }}
                        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                        style={{ overflow: expanded ? "auto" : "hidden" }}
                        // keep wheel/trackpad scroll inside the text instead of the rail
                        onWheel={(e) => expanded && e.stopPropagation()}
                    >
                        <p className="pr-1 text-sm leading-6 text-[#293342]/70">{project.description}</p>
                        {isLong && !expanded && (
                            <div
                                className="pointer-events-none absolute inset-x-0 bottom-0 h-8"
                                style={{
                                    background: `linear-gradient(to top, ${project.color}, transparent)`,
                                }}
                            />
                        )}
                    </motion.div>

                    {isLong && (
                        <button
                            type="button"
                            onClick={() => setOpen((v) => !v)}
                            className="mono mt-2 self-start text-[10px] uppercase tracking-[.15em] text-[#293342]/60 underline underline-offset-4 hover:text-[#293342] lg:hidden"
                        >
                            {open ? "Show less" : "Read more"}
                        </button>
                    )}

                    <div className="flex-1" />

                    {/* stack */}
                    <div className="mt-4 flex flex-wrap gap-2">
                        {project.stack.map((item) => (
                            <span
                                key={item}
                                className="mono border border-[#293342]/20 px-2 py-1 text-[9px] uppercase tracking-wide"
                            >
                                {item}
                            </span>
                        ))}
                    </div>

                    {/* actions */}
                    <div className="mt-5 flex gap-2">
                        <button
                            className="ink-button inline-flex items-center gap-2 px-4 py-3 text-sm font-semibold"
                            onClick={() => window.open(project.github, "_blank")}
                        >
                            Github <ArrowUpRight size={17} />
                        </button>
                        <button
                            className="ink-button inline-flex items-center gap-2 px-4 py-3 text-sm font-semibold"
                            onClick={() => window.open(project.live, "_blank")}
                        >
                            See Live <ArrowUpRight size={17} />
                        </button>
                    </div>
                </div>
            </motion.div>

            {/* black veil on non-active cards */}
            <motion.div
                className="pointer-events-none absolute inset-0 bg-[#141a24]"
                initial={false}
                animate={{ opacity: dimmed ? 0.72 : 0 }}
                transition={{ duration: 0.45, ease: "easeOut" }}
            />
        </motion.article>
    );
}

export default function ProjectsRail({ projects }) {
    const scroller = useRef(null);
    const [activeIndex, setActiveIndex] = useState(null);
    const [progress, setProgress] = useState(0);
    const reduce = useReducedMotion();

    const onScroll = useCallback(() => {
        const el = scroller.current;
        if (!el) return;
        const max = el.scrollWidth - el.clientWidth;
        setProgress(max > 0 ? el.scrollLeft / max : 0);
    }, []);

    const scrollByCard = (dir) => {
        const el = scroller.current;
        if (!el) return;
        const card = el.querySelector("article");
        const step = card ? card.getBoundingClientRect().width + 20 : 400;
        el.scrollBy({ left: dir * step, behavior: reduce ? "auto" : "smooth" });
    };

    return (
        <div>
            {/* rail: negative margin + padding lets cards run to the screen edge while
          the first card still lines up with the rest of the section */}
            <div
                ref={scroller}
                onScroll={onScroll}
                onMouseLeave={() => setActiveIndex(null)}
                className="-mx-5 -my-10 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth px-5 py-10 sm:-mx-8 sm:px-8 lg:-mx-12 lg:px-12 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                style={{ scrollPaddingLeft: "inherit" }}
            >
                {projects.map((project, index) => (
                    <ProjectCard
                        key={project.title}
                        project={project}
                        index={index}
                        activeIndex={activeIndex}
                        setActiveIndex={setActiveIndex}
                        reduce={reduce}
                    />
                ))}
                
                <div className="w-1 shrink-0 sm:w-4" aria-hidden />
            </div>

            {/* controls */}
            <div className="mt-8 flex items-center gap-6">
                <div className="relative h-px flex-1 bg-[#293342]/20">
                    <div
                        className="absolute left-0 top-[-1px] h-[3px] bg-[#a35a4f] transition-[width] duration-200"
                        style={{ width: `${Math.max(12, progress * 100)}%` }}
                    />
                </div>
                <div className="flex gap-2">
                    <button
                        aria-label="Previous project"
                        onClick={() => scrollByCard(-1)}
                        className="grid h-11 w-11 place-items-center border border-[#293342]/25 transition hover:bg-[#293342] hover:text-white"
                    >
                        <ArrowLeft size={18} />
                    </button>
                    <button
                        aria-label="Next project"
                        onClick={() => scrollByCard(1)}
                        className="grid h-11 w-11 place-items-center border border-[#293342]/25 transition hover:bg-[#293342] hover:text-white"
                    >
                        <ArrowRight size={18} />
                    </button>
                </div>
            </div>
        </div>
    );
}

