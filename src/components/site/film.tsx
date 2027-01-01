"use client";

import { cn } from "cn";
import { Maximize, Pause, Play, Volume2, VolumeX } from "lucide-react";
import { useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";

const isBlocked = (error: unknown) =>
  error instanceof DOMException && error.name === "NotAllowedError";

type FilmProps = {
  /** File name in /videos. Needs `<name>.mp4` and `<name>-small.mp4` for phones. */
  name: string;
  poster: string;
  label: string;
  /** A link with this href starts the film over. */
  restartHref?: string;
  /** For films with small on-screen text. */
  fullscreen?: boolean;
  className?: string;
};

/** A film that plays on a loop while it is on screen, muted until the visitor turns the sound on. */
export function Film({
  name,
  poster,
  label,
  restartHref,
  fullscreen = false,
  className,
}: FilmProps) {
  const video = useRef<HTMLVideoElement>(null);
  const inView = useInView(video);
  const reduced = usePrefersReducedMotion();
  const [choice, setChoice] = useState<"play" | "pause" | null>(null);
  const [muted, setMuted] = useState(true);

  const playing = choice ? choice === "play" : !reduced;

  useEffect(() => {
    const film = video.current;
    if (!film) return;
    if (!playing || !inView) {
      film.pause();
      return;
    }
    // Some phones refuse even silent autoplay, such as in low power mode.
    film.play().catch((error) => {
      if (isBlocked(error)) setChoice("pause");
    });
  }, [playing, inView]);

  useEffect(() => {
    if (!restartHref) return;
    const onClick = (event: MouseEvent) => {
      const link = event.target instanceof Element ? event.target.closest("a") : null;
      if (!video.current || link?.getAttribute("href") !== restartHref) return;
      video.current.currentTime = 0;
      setChoice("play");
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [restartHref]);

  // The browser's own controls take over in full screen, so match them after.
  useEffect(() => {
    const film = video.current;
    if (!film) return;
    const onExit = () => {
      if (!document.fullscreenElement) setChoice(film.paused ? "pause" : "play");
    };
    film.addEventListener("fullscreenchange", onExit);
    film.addEventListener("webkitendfullscreen", onExit);
    return () => {
      film.removeEventListener("fullscreenchange", onExit);
      film.removeEventListener("webkitendfullscreen", onExit);
    };
  }, []);

  const openFullscreen = () => {
    const film = video.current as
      | (HTMLVideoElement & { webkitEnterFullscreen?: () => void })
      | null;
    // iPhones only have the webkit version.
    if (film?.requestFullscreen) film.requestFullscreen().catch(() => {});
    else film?.webkitEnterFullscreen?.();
  };

  return (
    <div
      className={cn(
        "rounded-[28px] bg-white p-2 shadow-[0_40px_80px_#2e4a5233,0_4px_12px_#2e4a5214] lg:p-2.5",
        className,
      )}
    >
      <div className="relative overflow-hidden rounded-[20px] bg-[#EEF4EC]">
        {/* Captions are part of the picture. */}
        <video
          ref={video}
          aria-label={label}
          poster={poster}
          width={1600}
          height={900}
          loop
          muted={muted}
          playsInline
          preload="none"
          onVolumeChange={(event) => setMuted(event.currentTarget.muted)}
          className="block aspect-video h-auto w-full"
        >
          <source src={`/videos/${name}-small.mp4`} type="video/mp4" media="(max-width: 767px)" />
          <source src={`/videos/${name}.mp4`} type="video/mp4" />
        </video>

        <button
          type="button"
          aria-label={playing ? "Pause film" : "Play film"}
          onClick={() => setChoice(playing ? "pause" : "play")}
          className={cn(control, "left-2 md:left-4")}
        >
          {playing ? (
            <Pause aria-hidden="true" className="size-[18px]" />
          ) : (
            <Play aria-hidden="true" className="size-[18px]" />
          )}
        </button>
        <button
          type="button"
          aria-label={muted ? "Turn sound on" : "Mute film"}
          onClick={() => setMuted(!muted)}
          className={cn(control, "right-2", fullscreen ? "md:right-[68px]" : "md:right-4")}
        >
          {muted ? (
            <VolumeX aria-hidden="true" className="size-[18px]" />
          ) : (
            <Volume2 aria-hidden="true" className="size-[18px]" />
          )}
        </button>
        {fullscreen && (
          <button
            type="button"
            aria-label="Watch in full screen"
            onClick={openFullscreen}
            className={cn(control, "right-2 max-md:top-2 max-md:bottom-auto md:right-4")}
          >
            <Maximize aria-hidden="true" className="size-[18px]" />
          </button>
        )}
      </div>
    </div>
  );
}

/* The film has light and dark scenes, so the focus ring carries both tones. */
const control =
  "focus-ring absolute bottom-2 grid size-10 cursor-pointer place-items-center rounded-full bg-teal-ink/75 text-white transition-[background-color,scale] duration-160 ease-out hover:bg-teal-ink focus-visible:shadow-[0_0_0_3px_white] active:scale-[0.95] md:bottom-4 md:size-11";

/** The Real Estate Enquiry Bot film, shared by Home and the bot page. */
export function BotFilm({ className }: Pick<FilmProps, "className">) {
  return (
    <Film
      name="real-estate-enquiry-bot-en"
      poster="/videos/real-estate-enquiry-bot-poster.jpg"
      label="Real Estate Enquiry Bot film: one enquiry on WhatsApp, from the first message to your agent. 2 minutes 30 seconds, with captions."
      fullscreen
      className={className}
    />
  );
}
