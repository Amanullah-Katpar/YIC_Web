import { useEffect, useRef, useState } from "react";

// Auto-load all past event images from the folder.
const pastEventImageModules = import.meta.glob("../Assets/PastEventHighlights/*.{jpg,jpeg,png,webp}", {
  eager: true,
});

function Events() {
const images = Object.values(pastEventImageModules)
  .map((module) => module.default)
  .filter(Boolean);
  const loopImages = [...images, ...images];

  const sectionRef = useRef(null);
  const sliderRef = useRef(null);
  const animationRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const isDraggingRef = useRef(false);
  const virtualScrollLeftRef = useRef(0);
  const lastTimeRef = useRef(0);
  const dragStartXRef = useRef(0);
  const dragStartScrollRef = useRef(0);

  useEffect(() => {
    const slider = sliderRef.current;
    const section = sectionRef.current;
    if (!slider) return undefined;
    if (!section) return undefined;

    // Smooth speed in pixels/second.
    const speedPxPerSecond = 24;
    slider.scrollLeft = 1;
    virtualScrollLeftRef.current = slider.scrollLeft;

    function isSectionVisible() {
      const rect = section.getBoundingClientRect();
      const viewHeight = window.innerHeight || document.documentElement.clientHeight;

      // Treat as visible only when it meaningfully overlaps the viewport.
      return rect.top < viewHeight * 0.9 && rect.bottom > viewHeight * 0.1;
    }

    function animate(timestamp) {
      if (!lastTimeRef.current) {
        lastTimeRef.current = timestamp;
      }
      const deltaMs = timestamp - lastTimeRef.current;
      lastTimeRef.current = timestamp;

      if (isSectionVisible() && !isDraggingRef.current) {
        virtualScrollLeftRef.current += (speedPxPerSecond * deltaMs) / 1000;
        slider.scrollLeft = virtualScrollLeftRef.current;
        const halfWidth = slider.scrollWidth / 2;

        // Infinite loop reset when passing halfway.
        if (slider.scrollLeft >= halfWidth) {
          virtualScrollLeftRef.current -= halfWidth;
          slider.scrollLeft = virtualScrollLeftRef.current;
        }
      }
      animationRef.current = requestAnimationFrame(animate);
    }

    animationRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationRef.current);
  }, []);

  function onMouseDown(event) {
    const slider = sliderRef.current;
    if (!slider) return;
    isDraggingRef.current = true;
    setIsDragging(true);
    dragStartXRef.current = event.clientX;
    dragStartScrollRef.current = slider.scrollLeft;
  }

  function onMouseMove(event) {
    const slider = sliderRef.current;
    if (!slider || !isDragging) return;
    const dragDistance = event.clientX - dragStartXRef.current;
    slider.scrollLeft = dragStartScrollRef.current - dragDistance;
    virtualScrollLeftRef.current = slider.scrollLeft;

    // Keep drag experience infinite both directions.
    const halfWidth = slider.scrollWidth / 2;
    if (slider.scrollLeft >= halfWidth) {
      slider.scrollLeft -= halfWidth;
      virtualScrollLeftRef.current = slider.scrollLeft;
      dragStartScrollRef.current -= halfWidth;
    } else if (slider.scrollLeft <= 0) {
      slider.scrollLeft += halfWidth;
      virtualScrollLeftRef.current = slider.scrollLeft;
      dragStartScrollRef.current += halfWidth;
    }
  }

  function stopDragging() {
    isDraggingRef.current = false;
    setIsDragging(false);
  }

  return (
    <section ref={sectionRef} id="events" className="bg-white px-6 py-20 md:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex items-center gap-4">
          <h2 className="scroll-animate text-4xl font-extrabold text-emerald-900">Past Events Highlights</h2>
          <div className="hidden h-[2px] flex-1 bg-green-700 md:block" />
        </div>
        <p className="scroll-animate mt-3 max-w-2xl text-lg text-emerald-700">
            A look at impactful events where young innovators built, learned, and collaborated.
        </p>

        {/* Slow marquee: auto-scroll, pause on hover, drag to move manually */}
        <div className="mt-8 overflow-hidden rounded-2xl border border-green-200 bg-white/80 px-4 py-6">
          {images.length === 0 ? (
            <div className="flex min-h-[220px] items-center justify-center text-emerald-700">
              No event highlight images are available yet.
            </div>
          ) : (
            <div
              ref={sliderRef}
              className={`no-scrollbar overflow-x-auto ${isDragging ? "cursor-grabbing" : "cursor-grab"}`}
              onMouseLeave={stopDragging}
              onMouseDown={onMouseDown}
              onMouseMove={onMouseMove}
              onMouseUp={stopDragging}
            >
              <div className="flex w-max gap-6 select-none">
                {loopImages.map((image, index) => (
                  <div
                    key={`${index}-${image}`}
                    className="h-56 w-[86vw] overflow-hidden rounded-2xl border border-green-200 bg-white shadow-sm sm:w-[46vw] lg:w-[31vw]"
                  >
                    <img
                      src={image}
                      alt={`Past Event Highlight ${index % images.length + 1}`}
                      className="h-full w-full object-cover"
                      draggable="false"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <style>
        {`
          .no-scrollbar {
            -ms-overflow-style: none;
            scrollbar-width: none;
          }
          .no-scrollbar::-webkit-scrollbar {
            display: none;
          }
        `}
      </style>
    </section>
  );
}

export default Events;
