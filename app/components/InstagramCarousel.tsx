"use client";

import Image from "next/image";
import { ArrowLeft, ArrowRight, Camera, Play, X } from "lucide-react";
import { createPortal } from "react-dom";
import { useEffect, useRef, useState } from "react";
import type { InstagramPost } from "../lib/instagram";

const instagramUrl = process.env.NEXT_PUBLIC_INSTAGRAM_URL ?? "https://www.instagram.com/massasjenygren/";
const dateFormat = new Intl.DateTimeFormat("nb-NO", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "Europe/Oslo",
});

type InstagramEmbedWindow = Window & {
  instgrm?: { Embeds?: { process: () => void } };
};

let embedScriptPromise: Promise<void> | null = null;

function loadInstagramEmbedScript(): Promise<void> {
  const instagram = window as InstagramEmbedWindow;
  if (instagram.instgrm?.Embeds?.process) return Promise.resolve();
  if (embedScriptPromise) return embedScriptPromise;

  embedScriptPromise = new Promise<void>((resolve, reject) => {
    const script = document.createElement("script");
    script.src = "https://www.instagram.com/embed.js";
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => {
      script.remove();
      embedScriptPromise = null;
      reject(new Error("Instagram embed script could not load"));
    };
    document.head.appendChild(script);
  });
  return embedScriptPromise;
}

function InstagramEmbed({ permalink }: { permalink: string }) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let active = true;
    void loadInstagramEmbedScript()
      .then(() => {
        if (active) (window as InstagramEmbedWindow).instgrm?.Embeds?.process();
      })
      .catch(() => {
        if (active) setFailed(true);
      });
    return () => { active = false; };
  }, []);

  return (
    <div className="w-full min-w-0 overflow-hidden bg-paper px-2 py-3">
      {failed ? (
        <p className="px-3 py-10 text-center text-sm text-muted-ink">
          Kunne ikke laste Instagram-avspilleren. <a href={permalink} target="_blank" rel="noopener noreferrer" className="underline">Åpne videoen på Instagram</a>.
        </p>
      ) : (
        <blockquote
          className="instagram-media"
          data-instgrm-permalink={permalink}
          data-instgrm-version="14"
          style={{ background: "#fff", border: 0, margin: "0 auto", maxWidth: "100%", minWidth: "0", width: "100%" }}
        >
          <a href={permalink} target="_blank" rel="noopener noreferrer">Laster Instagram-video …</a>
        </blockquote>
      )}
    </div>
  );
}

function InstagramVideoDialog({ permalink, onClose }: { permalink: string; onClose: () => void }) {
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [onClose]);

  return createPortal(
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/80 p-3 sm:p-6" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <div role="dialog" aria-modal="true" aria-label="Instagram-video" className="flex max-h-[95dvh] w-full max-w-[430px] flex-col overflow-hidden rounded-2xl bg-paper shadow-2xl">
        <div className="flex shrink-0 items-center justify-between border-b border-ink/10 px-4 py-3">
          <span className="text-sm font-semibold text-ink">Video fra Nygren Massasje</span>
          <button type="button" onClick={onClose} aria-label="Lukk video" className="grid size-10 place-items-center rounded-full hover:bg-leire focus-visible:outline-2 focus-visible:outline-mur"><X aria-hidden="true" className="size-5" /></button>
        </div>
        <div className="min-h-0 overflow-y-auto">
          <InstagramEmbed permalink={permalink} />
        </div>
      </div>
    </div>,
    document.body,
  );
}


function InstagramPostCard({ post }: { post: InstagramPost }) {
  const [imageFailed, setImageFailed] = useState(false);
  const [videoPlaying, setVideoPlaying] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const [embedRequested, setEmbedRequested] = useState(false);
  const caption = post.caption.replace(/\s+/g, " ").trim();
  const excerpt = caption.length > 180 ? `${caption.slice(0, 177).trimEnd()}…` : caption;
  const date = post.timestamp ? new Date(post.timestamp) : null;
  const published = date && !Number.isNaN(date.getTime()) ? dateFormat.format(date) : null;

  return (
    <article className="w-[82vw] shrink-0 snap-start overflow-hidden rounded-[1.75rem] bg-paper sm:w-[430px] lg:w-[calc((100%_-_2.5rem)/3)]">
      <div className="relative aspect-[4/5] overflow-hidden bg-leire">
        {videoPlaying && post.videoUrl && !videoFailed ? (
          <video
            className="absolute inset-0 size-full object-contain bg-black"
            src={post.videoUrl}
            poster={post.imageUrl}
            controls
            playsInline
            autoPlay
            preload="none"
            onError={() => { setVideoFailed(true); setVideoPlaying(false); }}
            aria-label="Video fra Instagram"
          />
        ) : imageFailed ? (
          <div className="flex h-full flex-col items-center justify-center gap-3 px-6 text-center text-muted-ink">
            <Camera aria-hidden="true" className="size-7" />
            <p className="text-base">Se innlegget på Instagram</p>
          </div>
        ) : (
          <Image
            src={post.imageUrl}
            alt=""
            fill
            className="object-cover"
            sizes="(min-width: 1536px) 443px, (min-width: 1024px) 30vw, (min-width: 640px) 430px, 82vw"
            onError={() => setImageFailed(true)}
          />
        )}
        {post.mediaType === "VIDEO" && !videoPlaying && !videoFailed && post.videoUrl && (
          <button
            type="button"
            onClick={() => setVideoPlaying(true)}
            className="absolute inset-0 flex items-center justify-center bg-black/10 transition hover:bg-black/20 focus-visible:outline-4 focus-visible:outline-offset-[-4px] focus-visible:outline-mur"
            aria-label="Spill av Instagram-video i kortet"
          >
            <span className="grid size-16 place-items-center rounded-full bg-paper/95 text-ink shadow-lg">
              <Play aria-hidden="true" className="size-7 fill-current" />
            </span>
          </button>
        )}
        {post.mediaType === "VIDEO" && !videoPlaying && (!post.videoUrl || videoFailed) && (
          <button
            type="button"
            onClick={() => setEmbedRequested(true)}
            className="absolute inset-0 flex items-center justify-center bg-black/10 transition hover:bg-black/20 focus-visible:outline-4 focus-visible:outline-offset-[-4px] focus-visible:outline-mur"
            aria-label="Last inn Instagram-avspiller for video"
          >
            <span className="flex items-center gap-2 rounded-full bg-paper/95 px-5 py-3 text-sm font-semibold text-ink shadow-lg">
              <Play aria-hidden="true" className="size-5 fill-current" /> Spill av her
            </span>
          </button>
        )}
      </div>
      <div className="p-6">
        {published && <time dateTime={post.timestamp!} className="text-sm font-medium text-mur">{published}</time>}
        {excerpt && <p className="mt-3 break-words text-base leading-7 text-ink/78">{excerpt}</p>}
        <a
          href={post.permalink}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-block text-sm font-semibold underline underline-offset-4 hover:text-mur focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-mur"
        >
          Se innlegget på Instagram<span className="sr-only"> (åpnes i ny fane)</span>
        </a>
      </div>
      {embedRequested && <InstagramVideoDialog permalink={post.permalink} onClose={() => setEmbedRequested(false)} />}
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
        const response = await fetch("/api/instagram", { signal: controller.signal });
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
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.current?.scrollBy({
      left: direction * Math.min(track.current.clientWidth * 0.82, 460),
      behavior: reducedMotion ? "auto" : "smooth",
    });
  };

  return (
    <section id="instagram" aria-labelledby="instagram-heading" className="overflow-x-clip bg-sand px-5 py-24 text-ink sm:px-8 lg:px-12 lg:py-32">
      <div className="mx-auto min-w-0 max-w-[88rem]">
        <div className="mb-12 flex flex-col gap-7 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-mur"><Camera aria-hidden="true" className="size-4" /> Fra Instagram</p>
            <h2 id="instagram-heading" className="mt-5 font-serif text-5xl leading-none tracking-[-0.035em] sm:text-6xl">Små pust i hverdagen.</h2>
          </div>
          {posts.length > 1 && (
            <div className="flex items-center gap-3">
              <button type="button" onClick={() => move(-1)} aria-label="Forrige innlegg" aria-controls="instagram-posts" className="grid size-12 place-items-center rounded-full border border-ink/25 transition hover:bg-ink hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"><ArrowLeft aria-hidden="true" className="size-5" /></button>
              <button type="button" onClick={() => move(1)} aria-label="Neste innlegg" aria-controls="instagram-posts" className="grid size-12 place-items-center rounded-full border border-ink/25 transition hover:bg-ink hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"><ArrowRight aria-hidden="true" className="size-5" /></button>
            </div>
          )}
        </div>
        {posts.length > 0 ? (
          <div id="instagram-posts" ref={track} className="scrollbar-none flex w-full min-w-0 snap-x snap-mandatory gap-5 overflow-x-auto overscroll-x-contain">
            {posts.map((post) => <InstagramPostCard key={post.id} post={post} />)}
          </div>
        ) : (
          <div role="status" className="rounded-2xl border border-ink/15 px-6 py-8 text-base leading-7 text-muted-ink">
            {loading ? "Henter innlegg fra Instagram …" : "Se siste nytt og små øyeblikk fra Caroline på Instagram."}
          </div>
        )}
        <a href={instagramUrl} target="_blank" rel="noopener noreferrer" className="mt-9 inline-flex min-h-11 items-center border-b border-ink/30 pb-1 text-sm font-semibold transition hover:border-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink">
          Følg på Instagram
        </a>
      </div>
    </section>
  );
}
