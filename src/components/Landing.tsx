import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

type LandingProps = {
  onComplete: () => void;
  guestName: string | null;
};

const START_YEAR = 2018;
const END_YEAR = 2026;

export const Landing = ({ onComplete, guestName }: LandingProps) => {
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
    <div className="font-blanket fixed inset-0 z-50 mx-auto flex max-w-[500px] flex-col justify-between bg-[#000] px-10 py-14 text-white">
      <div className="flex flex-col gap-7">
        <p className="text-5xl leading-[1.4] tracking-widest">
          Wedding <br /> Invitation
        </p>
        <div className="h-1 w-12 border-t border-white/70"></div>

        {guestName ? (
          <div className="font-gowun-batang flex flex-col gap-1.5 text-sm text-white/90">
            <p>
              저희의 결혼식에 <strong className="border-b">{guestName}</strong>
              님을 초대합니다.
            </p>
            <p>
              소중한 시간 내주시어 약속의 현장에 증인이 되어주신다면 더 없는
              기쁨으로 간직하겠습니다.
            </p>
          </div>
        ) : (
          ""
        )}
      </div>

      <div className="flex w-full items-baseline gap-5 rounded-full">
        <p className="text-2xl tracking-widest">2017</p>
        <div ref={barRef} className="h-full w-full border-b border-white/70" />
        <p className="text-5xl tracking-widest">{year}</p>
      </div>
    </div>
  );
};
