"use client";

import Image from "next/image";
import { ArrowLeft, ArrowRight, Camera, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { InstagramPost } from "../lib/instagram";

import { business } from "../data/business";
const instagramUrl =
  process.env.NEXT_PUBLIC_INSTAGRAM_URL ?? business.instagram;
const dateFormat = new Intl.DateTimeFormat("nb-NO", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "Europe/Oslo",
});

function InstagramPostCard({ post }: { post: InstagramPost }) {
  const [index, setIndex] = useState(0);
  const clips = post.clips ?? [];
  const poster = clips[index]?.poster ?? post.imageUrl;
  const src = clips[index]?.url ?? post.videoUrl;
  const player = useRef<HTMLVideoElement>(null);
  const [imageFailed, setImageFailed] = useState(false);
  const [videoPlaying, setVideoPlaying] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const [waiting, setWaiting] = useState(false);

  useEffect(() => {
    const video = player.current;
    if (!video) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting && !document.pictureInPictureElement)
        video.pause();
    });
    observer.observe(video);
    return () => observer.disconnect();
  }, [index, videoFailed]);

  useEffect(() => {
    if (!waiting) return;
    const timer = window.setTimeout(() => {
      if (player.current && player.current.readyState < 2) fail();
    }, 15000);
    return () => window.clearTimeout(timer);
  }, [waiting]);

  function fail() {
    setWaiting(false);
    setVideoFailed(true);
    setVideoPlaying(false);
  }

  function play() {
    const video = player.current;
    if (!video || !src) return;
    // Keep play() in the tap handler for mobile browsers. No video request before this.
    video.hidden = false;
    video.src = src;
    setVideoPlaying(true);
    setWaiting(true);
    video.play().catch((error) => {
      if (player.current !== video || error.name === "AbortError") return;
      if (error.name === "NotAllowedError") setWaiting(false);
      else fail();
    });
  }

  function nextClip() {
    player.current?.pause();
    setWaiting(false);
    setVideoPlaying(false);
    setVideoFailed(false);
    setImageFailed(false);
    setIndex((index + 1) % clips.length);
  }

  const caption = post.caption.replace(/\s+/g, " ").trim();
  const excerpt =
    caption.length > 180 ? `${caption.slice(0, 177).trimEnd()}…` : caption;
  const date = post.timestamp ? new Date(post.timestamp) : null;
  const published =
    date && !Number.isNaN(date.getTime()) ? dateFormat.format(date) : null;

  return (
    <article className="w-[82vw] shrink-0 snap-start overflow-hidden rounded-[1.75rem] bg-paper sm:w-[430px] lg:w-[calc((100%_-_2.5rem)/3)]">
      <div className="relative aspect-[4/5] overflow-hidden bg-leire">
        {src && !videoFailed && (
          <video
            ref={player}
            key={index}
            hidden={!videoPlaying}
            className="absolute inset-0 size-full object-contain bg-black"
            controls
            playsInline
            preload="none"
            onPlay={(event) => {
              const active = event.currentTarget;
              active
                .closest("#instagram-posts")
                ?.querySelectorAll("video")
                .forEach((other) => {
                  if (other !== active) other.pause();
                });
            }}
            onPlaying={() => setWaiting(false)}
            onError={fail}
            aria-label="Video fra Instagram"
          />
        )}
        {waiting && (
          <span
            role="status"
            className="pointer-events-none absolute inset-0 grid place-items-center text-sm text-white"
          >
            Laster video …
          </span>
        )}
        {!videoPlaying &&
          (imageFailed ? (
            <div className="flex h-full flex-col items-center justify-center gap-3 px-6 text-center text-muted-ink">
              <Camera aria-hidden="true" className="size-7" />
              <p className="text-base">Se innlegget på Instagram</p>
            </div>
          ) : (
            <Image
              src={poster}
              alt=""
              fill
              className="object-cover"
              sizes="(min-width: 1536px) 443px, (min-width: 1024px) 30vw, (min-width: 640px) 430px, 82vw"
              onError={() => setImageFailed(true)}
            />
          ))}
        {!videoPlaying && !videoFailed && src && (
          <button
            type="button"
            onClick={play}
            className="absolute inset-0 flex items-center justify-center bg-black/10 transition hover:bg-black/20 focus-visible:outline-4 focus-visible:outline-offset-[-4px] focus-visible:outline-mur"
            aria-label="Spill av Instagram-video i kortet"
          >
            <span className="grid size-16 place-items-center rounded-full bg-paper/95 text-ink shadow-lg">
              <Play aria-hidden="true" className="size-7 fill-current" />
            </span>
          </button>
        )}
        {!videoPlaying &&
          (videoFailed || (post.mediaType === "VIDEO" && !src)) && (
            <a
              href={post.permalink}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute inset-0 flex items-center justify-center bg-black/10 transition hover:bg-black/20 focus-visible:outline-4 focus-visible:outline-offset-[-4px] focus-visible:outline-mur"
              aria-label="Se videoen på Instagram (åpnes i ny fane)"
            >
              <span className="flex items-center gap-2 rounded-full bg-paper/95 px-5 py-3 text-sm font-semibold text-ink shadow-lg">
                <Play aria-hidden="true" className="size-5 fill-current" /> Se
                video på Instagram
              </span>
            </a>
          )}
        {clips.length > 1 && (
          <button
            type="button"
            className="absolute right-3 top-3"
            onClick={nextClip}
            aria-label={`Neste video i innlegget, viser ${index + 1} av ${clips.length}`}
          >
            <span className="flex items-center gap-2 rounded-full bg-paper/95 px-4 py-3 text-sm text-ink shadow">
              {index + 1} / {clips.length}{" "}
              <ArrowRight aria-hidden="true" className="size-4" />
            </span>
          </button>
        )}
      </div>
      <div className="p-6">
        {published && (
          <time
            dateTime={post.timestamp!}
            className="text-sm font-medium text-mur"
          >
            {published}
          </time>
        )}
        {excerpt && (
          <p className="mt-3 break-words text-base leading-7 text-ink/78">
            {excerpt}
          </p>
        )}
        <a
          href={post.permalink}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-block text-sm font-semibold underline underline-offset-4 hover:text-mur focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-mur"
        >
          Se innlegget på Instagram
          <span className="sr-only"> (åpnes i ny fane)</span>
        </a>
      </div>
    </article>
  );
}

export default function InstagramCarousel() {
  const track = useRef<HTMLDivElement>(null);
  const [posts, setPosts] = useState<InstagramPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();
    let mounted = true;
    const timeout = window.setTimeout(() => controller.abort(), 12000);

    async function loadPosts() {
      try {
        const response = await fetch("/api/instagram", {
          signal: controller.signal,
        });
        if (!response.ok) return;
        const data: { posts?: InstagramPost[] } = await response.json();
        if (mounted && Array.isArray(data.posts)) setPosts(data.posts);
      } catch {
        // Keep the profile link available if the feed cannot be reached.
      } finally {
        window.clearTimeout(timeout);
        if (mounted) setLoading(false);
      }
    }

    void loadPosts();
    return () => {
      mounted = false;
      window.clearTimeout(timeout);
      controller.abort();
    };
  }, []);

  const move = (direction: number) => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    track.current?.scrollBy({
      left: direction * Math.min(track.current.clientWidth * 0.82, 460),
      behavior: reducedMotion ? "auto" : "smooth",
    });
  };

  return (
    <section
      id="instagram"
      aria-labelledby="instagram-heading"
      className="overflow-x-clip bg-sand px-5 py-24 text-ink sm:px-8 lg:px-12 lg:py-32"
    >
      <div className="mx-auto min-w-0 max-w-[88rem]">
        <div className="mb-12 flex flex-col gap-7 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-mur">
              <Camera aria-hidden="true" className="size-4" /> Fra Instagram
            </p>
            <h2
              id="instagram-heading"
              className="mt-5 font-serif text-5xl leading-none tracking-[-0.035em] sm:text-6xl"
            >
              Små pust i hverdagen.
            </h2>
          </div>
          {posts.length > 1 && (
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => move(-1)}
                aria-label="Forrige innlegg"
                aria-controls="instagram-posts"
                className="grid size-12 place-items-center rounded-full border border-ink/25 transition hover:bg-ink hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
              >
                <ArrowLeft aria-hidden="true" className="size-5" />
              </button>
              <button
                type="button"
                onClick={() => move(1)}
                aria-label="Neste innlegg"
                aria-controls="instagram-posts"
                className="grid size-12 place-items-center rounded-full border border-ink/25 transition hover:bg-ink hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
              >
                <ArrowRight aria-hidden="true" className="size-5" />
              </button>
            </div>
          )}
        </div>
        {posts.length > 0 ? (
          <div
            id="instagram-posts"
            ref={track}
            className="scrollbar-none relative flex w-full min-w-0 snap-x snap-mandatory gap-5 overflow-x-auto overscroll-x-contain"
          >
            {posts.map((post) => (
              <InstagramPostCard key={post.id} post={post} />
            ))}
          </div>
        ) : (
          <div
            role="status"
            className="rounded-2xl border border-ink/15 px-6 py-8 text-base leading-7 text-muted-ink"
          >
            {loading
              ? "Henter innlegg fra Instagram …"
              : "Se siste nytt og små øyeblikk fra Caroline på Instagram."}
          </div>
        )}
        <a
          href={instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-9 inline-flex min-h-11 items-center border-b border-ink/30 pb-1 text-sm font-semibold transition hover:border-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
        >
          Følg på Instagram
        </a>
      </div>
    </section>
  );
}
