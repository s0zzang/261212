import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const IMAGE_SOURCES = [
  "/image/main-01.jpg",
  "/image/main-02.jpg",
  "/image/main-03.jpg",
];

// const DEFAULT_INVITATOR_NAME = "소중한 분께";

// const getInvitatorName = () => {
//   const name = new URLSearchParams(window.location.search).get("to")?.trim();

//   if (!name) {
//     return DEFAULT_INVITATOR_NAME;
//   }

//   return name.endsWith("님") ? name : `${name} 님`;
// };

export const ScrollAni = () => {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  // const invitatorName = getInvitatorName();

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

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
          scrub: 0.2,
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
    <section className="w-[calc(100% + var(--layout-padding) * 2)] -mx-(--layout-padding) bg-[#baaa8e52]">
      <div ref={sectionRef} className="relative">
        <div className="relative h-screen w-full overflow-hidden">
          {IMAGE_SOURCES.map((src) => (
            <img
              key={src}
              className="main-slide absolute inset-0 h-full w-full object-cover object-[60%_50%]"
              src={src}
              alt=""
            />
          ))}

          {/* dim */}
          <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(0,0,0,0.5)_0%,transparent_30%),linear-gradient(to_top,rgba(0,0,0,0.5)_0%,transparent_10%)]" />

          {/* textbox */}
          <div className="relative flex h-full flex-col pt-24 pb-20 text-center text-2xl text-white">
            <h1 className="font-blanket flex flex-col gap-3.5">
              <p className="text-xl tracking-wider opacity-80">
                Seungha Lee &nbsp;&&nbsp; Sojeong Lee
              </p>
              <p className="font-windsong relative mx-auto w-fit text-5xl font-medium tracking-wider">
                <span className="absolute top-[0.2em] left-0 h-0.5 w-full -translate-x-[105%] bg-white opacity-50"></span>
                Wedding Day
                <span className="absolute right-0 bottom-0 h-1 w-full translate-x-[103%] bg-white opacity-50"></span>
              </p>
              <p className="mt-1.5 text-xl tracking-wide opacity-80">
                2026. 12. 12. SAT. PM. 12:00
              </p>
            </h1>

            <h2 className="mx-auto mt-auto w-30 border-b-2 border-white/70 pt-2 font-medium tracking-widest opacity-80">
              {/* <span className="font-windsong text-3xl">Dear.</span>{" "}
              <span className="text-xl">{invitatorName}</span> */}
            </h2>
          </div>
        </div>
      </div>
    </section>
  );
};
