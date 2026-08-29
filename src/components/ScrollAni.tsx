import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Reveal } from "./common/Reveal";

const IMAGE_SOURCES = [
  "/image/main-01.jpg",
  "/image/main-02.jpg",
  "/image/main-03.jpg",
];

export const ScrollAni = () => {
  const sectionRef = useRef<HTMLDivElement | null>(null);

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({ ignoreMobileResize: true });

    const ctx = gsap.context(() => {
      const slides = gsap.utils.toArray<HTMLElement>(".main-slide");

      // 초기 상태
      gsap.set(slides, { autoAlpha: 0 });
      gsap.set(slides[0], { autoAlpha: 1 });

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: `+=${Math.max((slides.length - 1) * 100, 10)}%`,
          scrub: true,
          pin: true,
        },
      });

      slides.forEach((slide, index) => {
        if (index === 0) return;

        timeline
          .to(
            slides[index - 1],
            {
              autoAlpha: 0,
              duration: 0.5,
              ease: "none",
            },
            index - 1,
          )
          .to(slide, { autoAlpha: 1, duration: 0.5, ease: "none" }, index - 1);
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section>
      <div ref={sectionRef} className="flex h-svh flex-col py-20">
        {/* hero-top */}
        <div className="font-jost flex flex-col gap-4">
          <hr className="border-t border-black/15" />
          <span className="text-subtitle text-right tracking-[0.3em] text-gray-500 uppercase">
            our wedding day
          </span>
        </div>

        {/* hero-photo */}
        <div className="relative my-6 min-h-0 flex-1 overflow-hidden shadow-xl">
          {IMAGE_SOURCES.map((src) => (
            <img
              key={src}
              className="main-slide absolute inset-0 h-full w-full origin-center -translate-x-[5%] scale-110 object-cover object-[50%_70%] contrast-[0.9]"
              src={src}
              alt=""
            />
          ))}

          <div className="animate-float pointer-events-none absolute inset-x-0 bottom-5 flex flex-col items-center gap-1 text-white/80">
            <span className="font-jost text-subtitle tracking-[0.3em] uppercase">
              Scroll ↓
            </span>
          </div>
        </div>

        {/* hero-foot */}
        <div className="flex flex-col gap-4">
          <p className="flex items-end gap-2 text-[24px] font-medium">
            이승하
            <span className="font-windsong mr-1 text-3xl font-normal text-gray-500">
              and
            </span>
            이소정
          </p>

          <hr className="border-t border-black/15" />

          <div className="font-jost grid grid-cols-3 items-center text-xs text-gray-500 uppercase">
            <span className="text-left tracking-wider">2026.12.12. Sat</span>
            <span className="text-center tracking-wider">PM 12:00</span>
            <span className="text-right tracking-wider">엔씨 컨벤션 홀</span>
          </div>
        </div>
      </div>
    </section>
  );
};
