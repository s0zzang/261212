export const Message = () => {
  return (
    <div className="relative -mx-(--layout-padding) -mt-20">
      <img src="/image/ment/bg.png" alt="" className="w-full" />

      <div className="absolute inset-0 z-1 px-10 py-15">
        <div className="relative flex flex-col gap-1">
          <p className="font-windsong absolute -top-3 -left-8 rotate-[-15deg] text-5xl text-white/50">
            Together &nbsp;always
          </p>

          <img
            src="/image/ment/square-01.jpg"
            alt="웨딩 사진 01"
            className="w-full"
          />
          <img
            src="/image/ment/square-02.jpg"
            alt="웨딩 사진 02"
            className="w-full"
          />
          <img
            src="/image/ment/square-03.jpg"
            alt="웨딩 사진 03"
            className="w-full"
          />

          <img
            src="/image/ment/ribbon.svg"
            alt=""
            className="absolute -right-5 -bottom-2.5 w-17 rotate-[-15deg]"
          />
        </div>

        <div className="mt-7.5 text-center text-sm leading-8">
          <p className="leading-[1.6]">
            서로 마주보며 웃었던{" "}
            <strong className="reveal-text font-medium">8년 364일,</strong>
            <br />
            이제{" "}
            <strong className="reveal-text font-medium">새로운 1일</strong>을
            시작하려 합니다.
          </p>
          <p className="mt-2 leading-[1.6]">
            저희 두 사람이 하나님의 사랑에 힘입어
            <br />
            더욱 사랑할 수 있도록 축복해주시면 감사하겠습니다.
          </p>
        </div>
      </div>
    </div>
  );
};
