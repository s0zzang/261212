import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import { SectionTitle } from "./common/SectionTitle";

const GALLERY_IMAGES = Array.from(
  { length: 9 },
  (_, i) => `/image/gallery/${String(i + 1).padStart(2, "0")}.jpg`,
);

const GALLERY_FULL_IMAGES = Array.from(
  { length: 15 },
  (_, i) => `/image/gallery/full/${String(i + 1).padStart(2, "0")}.jpg`,
);

export const Gallery = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="section sec06">
      <SectionTitle eyebrow="Gallery" title="웨딩 갤러리" />

      <p className="text-text-gray-500 mb-3 text-xs">
        * 사진을 클릭하시면 더 많은 사진을 볼 수 있습니다.
      </p>

      <div className="grid grid-cols-3 gap-y-6">
        {GALLERY_IMAGES.map((src, index) => (
          <div
            key={src}
            role="button"
            tabIndex={0}
            onClick={() => setOpenIndex(index)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") setOpenIndex(index);
            }}
          >
            <img
              src={src}
              alt={`웨딩 사진 ${index + 1}`}
              className="w-full object-cover"
            />
            <p className="black mt-2 text-center text-[10px]">(0{index + 1})</p>
          </div>
        ))}
      </div>

      {openIndex !== null && (
        <div className="fixed inset-0 z-50 bg-black/90">
          <button
            type="button"
            className="absolute top-6 right-6 z-10 text-lg text-white"
            onClick={() => setOpenIndex(null)}
          >
            닫기
          </button>

          <Swiper
            modules={[Pagination]}
            pagination={{ type: "fraction" }}
            initialSlide={openIndex}
            className="h-full w-full"
          >
            {GALLERY_FULL_IMAGES.map((src, index) => (
              <SwiperSlide key={src}>
                <img
                  src={src}
                  alt={`웨딩 사진 ${index + 1}`}
                  className="relative top-1/2 w-full max-w-[500px] -translate-y-1/2 object-contain"
                />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      )}
    </section>
  );
};
