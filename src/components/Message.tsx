import { SectionTitle } from "./common/SectionTitle";
import { Reveal } from "./common/Reveal";

export const Message = () => {
  return (
    <div className="relative -mx-(--layout-padding) bg-[url('/image/ment/bg.png')] bg-cover bg-center bg-no-repeat">
      <div className="px-6 pt-10 pb-85">
        <SectionTitle eyebrow="Invitation" title="" color="white" />

        <Reveal>
          <div className="relative flex flex-col gap-1 px-3">
            <img
              src="/image/ment/square-01.jpg"
              alt="웨딩 사진 01"
              className="aspect-71/19 w-full object-cover"
            />
            <img
              src="/image/ment/square-02.jpg"
              alt="웨딩 사진 02"
              className="aspect-71/19 w-full object-cover"
            />
            <img
              src="/image/ment/square-03.jpg"
              alt="웨딩 사진 03"
              className="aspect-71/19 w-full object-cover"
            />

            <img
              src="/image/ment/ribbon.svg"
              alt=""
              className="absolute -right-3.5 -bottom-2.5 w-17 rotate-[-15deg]"
            />
          </div>
        </Reveal>

        <div className="mt-8 text-center text-sm leading-8">
          <p className="leading-[1.6]">
            서로 마주보며 웃었던{" "}
            <strong className="reveal-text font-semibold">8년 364일,</strong>
            <br />
            이제{" "}
            <strong className="reveal-text font-semibold">새로운 1일</strong>을
            시작하려 합니다.
          </p>
          <p className="mt-2 leading-[1.6]">
            저희 두 사람이 하나님의 사랑에 힘입어
            <br />
            더욱 사랑할 수 있도록 축복해주시면 감사하겠습니다.
          </p>

          <div className="text-sm">
            <hr className="mx-auto my-5 w-20 border-t border-black/15" />
            <p className="flex items-end justify-center">
              이재웅 · 박미숙
              <span className="mr-2 ml-1 opacity-80">의 장남</span> 승하
            </p>
            <p className="flex items-end justify-center">
              이건춘 · 박효숙
              <span className="mr-2 ml-1 opacity-80">의 장녀</span> 소정
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
