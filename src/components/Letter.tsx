import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import { SectionTitle } from "./common/SectionTitle";

interface LetterEntry {
  date: string;
  image: string;
  caption: string;
}

const LETTER_ENTRIES: LetterEntry[] = [
  {
    date: "2017.12",
    image: "/image/sec02/letter_2017.png",
    caption: "승하가 소정이에게 첫 번째로 보낸 편지",
  },
  {
    date: "2018.10",
    image: "/image/sec02/letter_2018.png",
    caption: "승하의 300일 기념 편지",
  },
  {
    date: "2019.08",
    image: "/image/sec02/letter_2019.png",
    caption: "소정의 600일 기념 편지",
  },
  {
    date: "2020.05",
    image: "/image/sec02/letter_2020.png",
    caption: "소정의 900일 기념 편지",
  },
  {
    date: "2021.12",
    image: "/image/sec02/letter_2021.png",
    caption: "승하의 4주년 기념 편지",
  },
  {
    date: "2023.06",
    image: "/image/sec02/letter_2023_1.png",
    caption: "소정의 2000일 기념 편지",
  },
  {
    date: "2023.06",
    image: "/image/sec02/letter_2023_2.png",
    caption: "승하의 2000일 기념 편지",
  },
  {
    date: "2024.12",
    image: "/image/sec02/letter_2024.png",
    caption: "2024년도를 마무리하는 소정의 편지",
  },
  {
    date: "2025.12",
    image: "/image/sec02/letter_2025.png",
    caption: "소정의 8주년 기념 편지",
  },
];

const Letter = () => {
  const [paginationEl, setPaginationEl] = useState<HTMLDivElement | null>(null);

  return (
    <section className="sec-letter relative -mx-4">
      <SectionTitle eyebrow="history" title="" />

      <Swiper
        modules={[Pagination]}
        pagination={
          paginationEl ? { el: paginationEl, clickable: true } : false
        }
        loop={true}
        slidesPerView={1.2}
        centeredSlides
        spaceBetween={16}
        className="letter-swiper -mx-4 px-4"
      >
        {LETTER_ENTRIES.map((entry) => (
          <SwiperSlide key={entry.date}>
            <div className="year rounded-[10px] border border-gray-100 bg-[linear-gradient(rgb(255_255_255/0.5),rgb(255_255_255/0.5))] p-5 text-xs">
              <div className="flex flex-col items-center gap-4">
                <span className="font-jost rounded-[50%] border border-black/80 px-3 py-px">
                  {entry.date}
                </span>

                <img src={entry.image} alt="" className="w-full" />

                <p className="mt-3 flex gap-2 rounded-sm bg-black/5 px-2 py-1 text-black/70">
                  {entry.caption}
                </p>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      <div
        ref={setPaginationEl}
        className="letter-swiper-pagination mt-8 flex justify-center gap-2 [&>.swiper-pagination-bullet-active]:bg-gray-500! [&>span]:mx-0! [&>span]:h-1.5! [&>span]:w-1.5! [&>span]:bg-black/10!"
      />
    </section>
  );
};

export default Letter;
