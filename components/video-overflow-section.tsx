"use client";

import { useReducedMotion } from "framer-motion";

const videoPanels = [
  {
    src: "/videos/holistic-wellbeing.mp4",
    poster: "/videos/holistic-wellbeing-poster.jpg",
    title: "Wellbeing",
    label: "Holistic moments",
  },
  {
    src: "/videos/ege-terapisi.mp4",
    poster: "/videos/ege-terapisi-poster.jpg",
    title: "Ege Terapisi",
    label: "Fresh ritual",
  },
  {
    src: "/videos/yesil-cay-capcut.mp4",
    poster: "/videos/yesil-cay-capcut-poster.jpg",
    title: "Yeşil Çay",
    label: "Lazika tea craft",
  },
];

export function VideoOverflowSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative bg-stone-950 text-white" aria-labelledby="video-overflow-title">
      <h2 id="video-overflow-title" className="sr-only">
        Cafe Lazika video moments
      </h2>

      <div
        className="overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        aria-label="Horizontally scrollable Cafe Lazika video gallery"
      >
        <div className="flex h-[78svh] min-h-[560px] w-[156vw] min-w-[1040px] max-h-[920px] md:h-[86svh] md:w-[132vw]">
          {videoPanels.map((video, index) => (
            <article
              key={`${video.title}-${index}`}
              className="group relative h-full flex-1 overflow-hidden bg-stone-900"
            >
              <video
                className="absolute inset-0 h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.035] group-hover:brightness-110"
                autoPlay={!reduceMotion}
                loop
                muted
                playsInline
                preload={!reduceMotion && index === 0 ? "auto" : "metadata"}
                poster={video.poster}
                aria-label={`${video.label} video`}
              >
                <source src={video.src} type="video/mp4" />
                Your browser does not support the video tag.
              </video>

              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-black/20 opacity-80 transition duration-500 group-hover:opacity-55" />
              <div className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/75 transition group-hover:text-white">
                  {video.label}
                </p>
                <h3 className="mt-2 font-heading text-3xl font-semibold leading-none sm:text-5xl">
                  {video.title}
                </h3>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
