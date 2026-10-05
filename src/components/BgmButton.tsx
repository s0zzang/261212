import { useEffect, useRef, useState } from "react";

const BGM_SRC = "/audio/bgm.m4a";
const BGM_VOLUME = 0.5;

export const BgmButton = () => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  /**
   * 브라우저 정책상 소리가 있는 자동재생은 차단되므로,
   * 마운트 시 한 번 시도하고 막히면 첫 사용자 동작에서 재생한다.
   */
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = BGM_VOLUME;

    const events = ["pointerdown", "touchstart", "keydown"] as const;
    let detach = () => {};

    const startOnFirstGesture = () => {
      void audio.play().catch(() => {});
      detach();
    };

    void audio.play().catch(() => {
      events.forEach((event) =>
        window.addEventListener(event, startOnFirstGesture, { once: true }),
      );

      detach = () => {
        events.forEach((event) =>
          window.removeEventListener(event, startOnFirstGesture),
        );
      };
    });

    return () => {
      detach();
    };
  }, []);

  /** 재생 상태를 오디오 엘리먼트와 동기화 (외부 중단 대응) */
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const syncPlaying = () => setIsPlaying(!audio.paused);

    audio.addEventListener("play", syncPlaying);
    audio.addEventListener("pause", syncPlaying);

    return () => {
      audio.removeEventListener("play", syncPlaying);
      audio.removeEventListener("pause", syncPlaying);
    };
  }, []);

  const handleToggle = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused) {
      void audio.play().catch(() => {});
    } else {
      audio.pause();
    }
  };

  return (
    <div className="pointer-events-none fixed top-0 right-0 z-40 w-full max-w-(--layout-width) min-[500px]:w-(--layout-right-width) min-[500px]:max-w-none">
      <audio ref={audioRef} src={BGM_SRC} loop preload="metadata" />

      <button
        type="button"
        aria-label={isPlaying ? "배경음악 끄기" : "배경음악 켜기"}
        aria-pressed={isPlaying}
        className="pointer-events-auto absolute top-5 right-5 flex size-7 items-center justify-center rounded-full border border-gray-100 bg-white/30 text-gray-500 backdrop-blur-sm transition-transform active:scale-95"
        onClick={handleToggle}
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M2.5 6.25h1.75L7.5 3.5v9L4.25 9.75H2.5z"
            stroke="currentColor"
            strokeWidth="1.25"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {isPlaying ? (
            <>
              <path
                d="M10 6.25a2.5 2.5 0 0 1 0 3.5"
                stroke="currentColor"
                strokeWidth="1.25"
                strokeLinecap="round"
              />
              <path
                d="M12 4.5a5 5 0 0 1 0 7"
                stroke="currentColor"
                strokeWidth="1.25"
                strokeLinecap="round"
              />
            </>
          ) : (
            <path
              d="M10.5 6.5l3.5 3.5M14 6.5l-3.5 3.5"
              stroke="currentColor"
              strokeWidth="1.25"
              strokeLinecap="round"
            />
          )}
        </svg>
      </button>
    </div>
  );
};
