import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

type LandingProps = {
  onComplete: () => void;
};

const START_YEAR = 2018;
const END_YEAR = 2026;

export const Landing = ({ onComplete }: LandingProps) => {
  const barRef = useRef<HTMLDivElement | null>(null);
  const [year, setYear] = useState(START_YEAR);

  useEffect(() => {
    const counter = { value: START_YEAR };

    const timeline = gsap.timeline({
      defaults: { ease: "power3.inOut", duration: 4 },
      onComplete: () => {
        window.setTimeout(onComplete, 250);
      },
    });

    timeline
      .fromTo(
        barRef.current,
        { width: "3%" },
        { width: "100%", transformOrigin: "left center" },
        0,
      )
      .to(
        counter,
        {
          value: END_YEAR,
          onUpdate: () => {
            setYear(Math.round(counter.value));
          },
        },
        0,
      );

    return () => {
      timeline.kill();
    };
  }, [onComplete]);

  return (
    <div className="font-blanket fixed inset-0 z-50 flex flex-col bg-black px-14 pt-24 pb-36 text-white">
      <p className="before:content:'' relative text-5xl leading-[1.4] tracking-widest before:absolute before:top-8 before:right-0 before:block before:h-1 before:w-58 before:border-b before:border-white/70">
        Wedding <br /> Invitation
      </p>

      <div className="mt-auto flex h-1 w-full items-baseline gap-5 rounded-full">
        <p className="text-2xl tracking-widest">2017</p>
        <div
          ref={barRef}
          className="h-full w-full rounded-full border-b border-white/70"
        />
        <p className="text-5xl tracking-widest">{year}</p>
      </div>
    </div>
  );
};
