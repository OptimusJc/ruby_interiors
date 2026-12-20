import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Pause, Play, Star } from "lucide-react";
import SectionHeader from "@/components/SectionHeader";
import { Button } from "@/components/ui/button";
import { cn } from "@/utils/classname";
import Testimonial from "./Testimonial";
import { googleRating, testimonials } from "./testimonials";

/** Seconds each card takes to scroll past, so the speed stays even as reviews are added. */
const SECONDS_PER_CARD = 8;

/** True once the element has scrolled into view (and stays true). */
function useRevealed<T extends Element>() {
  const ref = useRef<T>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      setRevealed(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return { ref, revealed };
}

/**
 * Home-page testimonials: an endless, slowly scrolling row of reviews that
 * pauses on hover, on keyboard focus, or with its pause button. With reduced
 * motion it is a still row the visitor scrolls by hand.
 */
export default function TestimonialsSection() {
  const { ref, revealed } = useRevealed<HTMLElement>();
  const [paused, setPaused] = useState(false);
  const count = testimonials.length;
  const loop = [...testimonials, ...testimonials];

  const reveal = (delay: number): { className: string; style: CSSProperties } => ({
    className: revealed ? "motion-safe:animate-fade-up-slow" : "motion-safe:opacity-0",
    style: { animationDelay: `${delay}ms` },
  });
  const heading = reveal(0);
  const row = reveal(150);

  return (
    <section ref={ref} aria-labelledby="reviews-title" className="flex flex-col gap-8">
      <div
        className={cn(
          "container flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between",
          heading.className,
        )}
        style={heading.style}
      >
        <SectionHeader
          id="reviews-title"
          eyebrow="Client reviews"
          title="Trusted Across Nairobi"
          lead="Feedback from homeowners, designers and office teams we've worked with since 2015."
        />
        <div className="flex shrink-0 items-center gap-3">
          <p className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-4 py-2 text-sm text-gray-600">
            <Star className="h-4 w-4 fill-brand-700 text-brand-700" aria-hidden />
            <span>
              <span className="font-semibold tabular-nums text-gray-900">
                {googleRating.toFixed(1)}
              </span>{" "}
              on Google
            </span>
          </p>
          <Button
            variant="secondary"
            size="icon"
            onClick={() => setPaused((p) => !p)}
            aria-pressed={paused}
            aria-label={paused ? "Play testimonials" : "Pause testimonials"}
            className="motion-reduce:hidden"
          >
            {paused ? <Play aria-hidden /> : <Pause aria-hidden />}
          </Button>
        </div>
      </div>

      <div
        className={cn(
          "group/marquee relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)] motion-reduce:overflow-x-auto motion-reduce:[mask-image:none]",
          row.className,
        )}
        style={row.style}
      >
        <ul
          aria-label="Client testimonials"
          className={cn(
            "flex w-max animate-marquee py-4 group-hover/marquee:[animation-play-state:paused] group-focus-within/marquee:[animation-play-state:paused] motion-reduce:animate-none motion-reduce:px-4",
            paused && "[animation-play-state:paused]",
          )}
          style={{ "--marquee-duration": `${count * SECONDS_PER_CARD}s` } as CSSProperties}
        >
          {loop.map((testimony, index) => {
            const copy = index >= count;
            return (
              <li
                key={`${testimony.author_name}-${index}`}
                aria-hidden={copy || undefined}
                className={cn(
                  "grid w-[300px] shrink-0 pr-6 sm:w-[380px]",
                  copy && "motion-reduce:hidden",
                )}
              >
                <Testimonial {...testimony} />
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
