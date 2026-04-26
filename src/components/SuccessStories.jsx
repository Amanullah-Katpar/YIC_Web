import { useEffect, useMemo, useRef, useState } from "react";

const videos = [
  {
    id: 1,
    src: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
    poster: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=500&q=80",
  },
  {
    id: 2,
    src: "https://samplelib.com/lib/preview/mp4/sample-5s.mp4",
    poster: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=500&q=80",
  },
  {
    id: 3,
    src: "https://samplelib.com/lib/preview/mp4/sample-10s.mp4",
    poster: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=500&q=80",
  },
  {
    id: 4,
    src: "https://www.w3schools.com/html/mov_bbb.mp4",
    poster: "https://images.unsplash.com/photo-1543269664-647f2b66c9f2?auto=format&fit=crop&w=500&q=80",
  },
  {
    id: 5,
    src: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.webm",
    poster: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=500&q=80",
  },
];

function normalizeIndex(index, length) {
  return (index + length) % length;
}

function SuccessStories() {
  const [activeIndex, setActiveIndex] = useState(2);
  const videoRefs = useRef({});
  const swipeStartXRef = useRef(null);

  const visibleCards = useMemo(() => {
    return [-2, -1, 0, 1, 2].map((offset) => {
      const idx = normalizeIndex(activeIndex + offset, videos.length);
      return { ...videos[idx], offset, idx };
    });
  }, [activeIndex]);

  useEffect(() => {
    Object.entries(videoRefs.current).forEach(([idx, video]) => {
      if (!video) return;
      if (Number(idx) !== activeIndex) {
        video.pause();
        video.currentTime = 0;
      }
    });
  }, [activeIndex]);

  function goToNext() {
    setActiveIndex((prev) => normalizeIndex(prev + 1, videos.length));
  }

  function goToPrev() {
    setActiveIndex((prev) => normalizeIndex(prev - 1, videos.length));
  }

  function handlePointerDown(event) {
    swipeStartXRef.current = event.clientX;
  }

  function handlePointerUp(event) {
    if (swipeStartXRef.current === null) return;

    const swipeDistance = event.clientX - swipeStartXRef.current;
    const swipeThreshold = 40;

    if (swipeDistance <= -swipeThreshold) {
      goToNext();
    } else if (swipeDistance >= swipeThreshold) {
      goToPrev();
    }

    swipeStartXRef.current = null;
  }

  return (
    <section id="success-stories" className="bg-white px-6 py-12 md:px-8 md:py-14">
      <div className="mx-auto max-w-7xl text-center">
        <div className="inline-block rounded-lg bg-emerald-100 px-4 py-2 text-sm font-semibold text-emerald-700 md:text-base">
          Our Success Stories
        </div>

        <h2 className="mt-5 text-3xl font-black leading-tight text-emerald-900 md:text-5xl">
          Igniting Change and Empowering Lives through Initiatives
        </h2>
        <p className="mx-auto mt-4 max-w-4xl text-base leading-relaxed text-zinc-700 md:text-xl">
          Discover how impactful programs are transforming lives globally. From career advancement to mental
          well-being, these stories showcase the real change being made.
        </p>

        <div
          className="mt-10 grid grid-cols-2 justify-items-center gap-4 touch-pan-y md:grid-cols-5 md:gap-6"
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          onPointerCancel={() => {
            swipeStartXRef.current = null;
          }}
        >
          {visibleCards.map((videoItem) => {
            const isCenter = videoItem.offset === 0;
            const motionClass =
              videoItem.offset === 0
                ? "scale-100 translate-y-0 opacity-100"
                : Math.abs(videoItem.offset) === 1
                  ? "scale-[0.95] translate-y-1 opacity-95"
                  : "scale-[0.9] translate-y-2 opacity-90";

            return (
              <button
                key={`${videoItem.id}-${videoItem.offset}`}
                type="button"
                onClick={() => setActiveIndex(videoItem.idx)}
                className={
                  "relative overflow-hidden rounded-2xl bg-zinc-200 shadow-md transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform " +
                  motionClass +
                  " " +
                  (isCenter
                    ? "col-span-2 h-[240px] w-[180px] md:col-span-1 md:h-[310px] md:w-[220px]"
                    : "h-[180px] w-[125px] md:h-[250px] md:w-[170px]")
                }
                aria-label={isCenter ? "Active video story" : "Select this story"}
              >
                <video
                  ref={(el) => {
                    videoRefs.current[videoItem.idx] = el;
                  }}
                  src={videoItem.src}
                  poster={videoItem.poster}
                  className="h-full w-full object-cover"
                  controls={isCenter}
                  playsInline
                  preload="metadata"
                  muted={!isCenter}
                  onPlay={(event) => {
                    if (!isCenter) {
                      event.currentTarget.pause();
                    }
                  }}
                />
                {!isCenter && <div className="pointer-events-none absolute inset-0 bg-black/20" />}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default SuccessStories;
