"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import Link from "next/link";
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minimize2,
  RotateCcw,
  X,
} from "lucide-react";
import type { Hotel, Room } from "@/types";
import { ReliableImage } from "@/components/ui/reliable-image";

const Hotel3DCanvas = dynamic(
  () => import("@/components/public/hotel-3d-canvas"),
  {
    ssr: false,
    loading: () => (
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="border-champagne/30 border-t-champagne h-8 w-8 animate-spin rounded-full border-4" />
      </div>
    ),
  }
);

type Hotspot = {
  id: string;
  label: string;
  description: string;
  href?: string;
};

type Scene = {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  alt: string;
  hotspots: Hotspot[];
};

type Props = {
  hotel: Hotel;
  rooms: Room[];
};

const FALLBACK_SRC = "/images/fallbacks/image-unavailable.svg";

function buildScenes(hotel: Hotel, rooms: Room[]): Scene[] {
  const scenes: Scene[] = [];
  const images = hotel.images.length ? hotel.images : [FALLBACK_SRC];

  scenes.push({
    id: "arrival",
    title: "Arrival & exterior",
    subtitle: "First impressions of the property",
    image: images[0],
    alt: `${hotel.name} exterior`,
    hotspots: [
      {
        id: "arrival-lobby",
        label: "Lobby",
        description: "Step into the arrival hall and concierge desk.",
      },
      {
        id: "arrival-gardens",
        label: "Gardens",
        description: "Landscaped arrival gardens and water features.",
      },
    ],
  });

  if (images[1]) {
    scenes.push({
      id: "lobby",
      title: "Lobby & living spaces",
      subtitle: "Grand interiors and social salons",
      image: images[1],
      alt: `${hotel.name} lobby`,
      hotspots: [
        {
          id: "lobby-bar",
          label: "Lounge bar",
          description: "Evening cocktails and champagne service.",
        },
        {
          id: "lobby-art",
          label: "Art collection",
          description: "Curated contemporary pieces throughout the lobby.",
        },
      ],
    });
  }

  rooms.slice(0, 3).forEach((room) => {
    const img = room.images?.[0] ?? images[0];
    scenes.push({
      id: `room-${room.slug}`,
      title: room.name,
      subtitle: `${room.type} · ${room.size} m² · ${room.capacity} guests`,
      image: img,
      alt: room.name,
      hotspots: [
        {
          id: `${room.slug}-bed`,
          label: "Suite bed",
          description: `Signature ${room.type.toLowerCase()} bedding and linens.`,
          href: `/rooms/${room.slug}`,
        },
        {
          id: `${room.slug}-view`,
          label: "Private view",
          description: "Floor-to-ceiling outlook over the property.",
          href: `/rooms/${room.slug}`,
        },
      ],
    });
  });

  if (images[2]) {
    scenes.push({
      id: "wellness",
      title: "Wellness & spa",
      subtitle: "Sanctuaries of stillness",
      image: images[2],
      alt: `${hotel.name} wellness`,
      hotspots: [
        {
          id: "wellness-pool",
          label: "Pool",
          description: "Heated infinity pool with panoramic views.",
        },
        {
          id: "wellness-spa",
          label: "Spa suite",
          description: "Treatment rooms and thermal circuit.",
        },
      ],
    });
  }

  if (images[3]) {
    scenes.push({
      id: "dining",
      title: "Dining",
      subtitle: "Tables worth the journey",
      image: images[3],
      alt: `${hotel.name} dining`,
      hotspots: [
        {
          id: "dining-main",
          label: "Restaurant",
          description: "Signature restaurant and tasting menus.",
        },
        {
          id: "dining-terrace",
          label: "Terrace",
          description: "Alfresco dining at sunset.",
        },
      ],
    });
  }

  return scenes;
}

export function Hotel3DExperience({ hotel, rooms }: Props) {
  const reduced = useReducedMotion();
  const [entered, setEntered] = useState(false);
  const [sceneIndex, setSceneIndex] = useState(0);
  const [activeHotspot, setActiveHotspot] = useState<Hotspot | null>(null);
  const [fullscreen, setFullscreen] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);
  const isMobile = typeof window !== "undefined" && window.innerWidth < 768;

  const scenes = useMemo(() => buildScenes(hotel, rooms), [hotel, rooms]);
  const scene = scenes[sceneIndex] ?? scenes[0];

  const frames = useMemo(
    () => scenes.map((s) => ({ url: s.image, title: s.title })),
    [scenes]
  );

  const resetView = useCallback(() => {
    setActiveHotspot(null);
  }, []);

  const goPrev = useCallback(() => {
    const next = (sceneIndex - 1 + scenes.length) % scenes.length;
    setActiveHotspot(null);
    setSceneIndex(next);
  }, [sceneIndex, scenes.length]);

  const goNext = useCallback(() => {
    const next = (sceneIndex + 1) % scenes.length;
    setActiveHotspot(null);
    setSceneIndex(next);
  }, [sceneIndex, scenes.length]);

  const handleFrameClick = useCallback((i: number) => {
    setSceneIndex(i);
    setActiveHotspot(null);
  }, []);

  useEffect(() => {
    if (!entered) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (activeHotspot) setActiveHotspot(null);
        else setEntered(false);
      } else if (e.key === "ArrowLeft") goPrev();
      else if (e.key === "ArrowRight") goNext();
      else if (e.key === "r" || e.key === "R") resetView();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [entered, activeHotspot, goPrev, goNext, resetView]);

  if (!entered) {
    return (
      <div className="bg-midnight text-ivory relative overflow-hidden rounded-2xl">
        <div className="relative aspect-[16/9] w-full">
          <ReliableImage
            src={scenes[0]?.image ?? hotel.images[0] ?? FALLBACK_SRC}
            alt={`${hotel.name} immersive experience preview`}
            className="object-cover opacity-70"
            sizes="(max-width: 1024px) 100vw, 60vw"
            fill
            priority
          />
          <div className="from-midnight/80 to-midnight/40 absolute inset-0 bg-gradient-to-t" />
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-6 text-center">
            <p className="text-champagne text-xs tracking-[0.4em] uppercase">
              Immersive experience
            </p>
            <h3 className="font-serif text-3xl md:text-4xl">
              Explore {hotel.name} in 3D
            </h3>
            <p className="text-ivory/75 max-w-xl text-sm md:text-base">
              Step into a spatial tour of the property. Drag to orbit, click
              frames for details, and navigate scenes.
            </p>
            <button
              type="button"
              onClick={() => setEntered(true)}
              className="bg-champagne text-midnight mt-2 rounded-full px-6 py-3 text-sm font-medium transition-transform hover:scale-105"
            >
              Enter experience
            </button>
            <p className="text-ivory/50 text-xs">
              Keyboard: ←/→ scenes · R reset · Esc exit
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`bg-midnight text-ivory relative overflow-hidden rounded-2xl ${fullscreen ? "fixed inset-0 z-50 rounded-none" : ""}`}
    >
      <div
        ref={stageRef}
        className="relative w-full"
        style={{
          aspectRatio: fullscreen ? "auto" : "16/9",
          height: fullscreen ? "100vh" : undefined,
        }}
      >
        <Hotel3DCanvas
          frames={frames}
          featuredIndex={sceneIndex}
          onFrameClick={handleFrameClick}
          reduced={!!reduced}
          isMobile={!!isMobile}
        />

        {/* Scene info */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 p-4 md:p-6">
          <div className="pointer-events-auto max-w-lg rounded-2xl bg-black/45 p-4 backdrop-blur">
            <p className="text-champagne text-xs tracking-[0.3em] uppercase">
              Scene {sceneIndex + 1} / {scenes.length}
            </p>
            <h4 className="font-serif text-xl md:text-2xl">{scene.title}</h4>
            <p className="text-ivory/80 mt-1 text-sm">{scene.subtitle}</p>
            {scene.hotspots.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-2">
                {scene.hotspots.map((h) => (
                  <button
                    key={h.id}
                    type="button"
                    onClick={() => setActiveHotspot(h)}
                    className="bg-champagne/15 text-ivory hover:bg-champagne/25 rounded-full px-3 py-1 text-xs"
                  >
                    {h.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Controls */}
        <div className="absolute top-4 right-4 z-30 flex items-center gap-2">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous scene"
            className="bg-midnight/50 text-ivory hover:bg-midnight/70 rounded-full p-2 backdrop-blur"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Next scene"
            className="bg-midnight/50 text-ivory hover:bg-midnight/70 rounded-full p-2 backdrop-blur"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={resetView}
            aria-label="Reset view"
            className="bg-midnight/50 text-ivory hover:bg-midnight/70 rounded-full p-2 backdrop-blur"
          >
            <RotateCcw className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => setFullscreen((v) => !v)}
            aria-label={fullscreen ? "Exit fullscreen" : "Enter fullscreen"}
            className="bg-midnight/50 text-ivory hover:bg-midnight/70 rounded-full p-2 backdrop-blur"
          >
            {fullscreen ? (
              <Minimize2 className="h-5 w-5" />
            ) : (
              <Maximize2 className="h-5 w-5" />
            )}
          </button>
          <button
            type="button"
            onClick={() => setEntered(false)}
            aria-label="Exit experience"
            className="bg-midnight/50 text-ivory hover:bg-midnight/70 rounded-full p-2 backdrop-blur"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Hotspot info panel */}
        <AnimatePresence>
          {activeHotspot && (
            <motion.div
              className="absolute inset-0 z-40 flex items-center justify-center bg-black/40 p-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveHotspot(null)}
            >
              <motion.div
                className="bg-surface text-foreground max-w-sm rounded-2xl p-6 shadow-2xl"
                initial={{ scale: 0.95, y: 12 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, y: 12 }}
                onClick={(e) => e.stopPropagation()}
              >
                <h5 className="font-serif text-xl">{activeHotspot.label}</h5>
                <p className="text-muted mt-2 text-sm">
                  {activeHotspot.description}
                </p>
                {activeHotspot.href && (
                  <Link
                    href={activeHotspot.href}
                    className="bg-forest text-ivory mt-4 inline-block rounded-xl px-4 py-2 text-sm"
                  >
                    View details
                  </Link>
                )}
                <div className="mt-4">
                  <button
                    type="button"
                    onClick={() => setActiveHotspot(null)}
                    className="text-muted text-sm underline"
                  >
                    Close
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export default Hotel3DExperience;
