"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import type { PublicPost } from "@/lib/public-api";

export function InsightsCarousel({ posts }: { posts: PublicPost[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);

  function slide(direction: -1 | 1) {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector<HTMLElement>("[data-insight-card]");
    const distance = card ? card.offsetWidth + 20 : track.clientWidth * 0.8;
    track.scrollBy({ left: distance * direction, behavior: "smooth" });
  }

  useEffect(() => {
    if (isPaused || posts.length < 2) return;

    const interval = window.setInterval(() => {
      const track = trackRef.current;
      if (!track) return;

      const card = track.querySelector<HTMLElement>("[data-insight-card]");
      const distance = card ? card.offsetWidth + 20 : track.clientWidth * 0.8;
      const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 8;

      track.scrollTo({
        left: atEnd ? 0 : track.scrollLeft + distance,
        behavior: "smooth",
      });
    }, 5000);

    return () => window.clearInterval(interval);
  }, [isPaused, posts.length]);

  return (
    <div
      className="mt-10"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setIsPaused(false);
        }
      }}
    >
      <div className="mb-5 flex justify-end gap-2">
        <button type="button" onClick={() => slide(-1)} aria-label="Previous insights" className="grid h-11 w-11 place-items-center rounded-full border border-brand/15 bg-white text-brand transition hover:border-accent hover:bg-accent hover:text-white"><ArrowLeft size={18}/></button>
        <button type="button" onClick={() => slide(1)} aria-label="Next insights" className="grid h-11 w-11 place-items-center rounded-full border border-brand/15 bg-white text-brand transition hover:border-accent hover:bg-accent hover:text-white"><ArrowRight size={18}/></button>
      </div>
      <div ref={trackRef} className="insights-slider-track flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" aria-label="Latest insights">
        {posts.map((post) => (
          <article data-insight-card key={post.id} className="group w-[min(86vw,380px)] min-w-[min(86vw,380px)] snap-start overflow-hidden rounded-2xl border border-brand/[.08] bg-white transition duration-300 hover:-translate-y-1 hover:shadow-[0_22px_55px_rgba(1,0,110,.10)] sm:w-[calc((100%-20px)/2)] sm:min-w-[calc((100%-20px)/2)] xl:w-[calc((100%-40px)/3)] xl:min-w-[calc((100%-40px)/3)]">
            <Link href={"/insights/" + post.slug} className="block aspect-[16/10] overflow-hidden bg-brand-light">
              {post.featured_image ? <img src={post.featured_image} alt={post.title} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-105"/> : <div className="h-full w-full bg-brand"/>}
            </Link>
            <div className="p-6">
              <p className="text-[.66rem] font-bold uppercase tracking-[.12em] text-accent">{post.category?.name || "Ratsonbase Insights"}</p>
              <Link href={"/insights/" + post.slug}><h3 className="mt-3 line-clamp-2 font-heading text-xl font-bold leading-snug text-brand transition group-hover:text-accent">{post.title}</h3></Link>
              {post.excerpt && <p className="mt-3 line-clamp-3 text-sm leading-7 text-slate-500">{post.excerpt}</p>}
              <Link href={"/insights/" + post.slug} className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-brand transition hover:text-accent">Read article <ArrowUpRight size={15}/></Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
