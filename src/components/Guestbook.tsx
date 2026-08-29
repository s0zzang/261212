import { SectionTitle } from "./common/SectionTitle";

export const Guestbook = () => {
  return (
    <section className="section sec07">
      <SectionTitle eyebrow="Guestbook" title="방명록" />

      <div className="flex flex-col gap-6 text-center text-gray-500">
        <p className="">
          방명록 대신 <strong>청첩장</strong>에 메시지를 남겨주세요.
          <br />
          결혼식 당일에 가져와주시면 <br />
          추첨을 통해 <strong>작은 선물</strong>을 드립니다.
        </p>

        <img
          src="/image/guestbook/back.jpg"
          alt="청첩장 뒷면 방명록 작성 안내"
          className="w-full"
        />

        <p className="text-left text-xs">
          * 작성한 청첩장은 예식장에 마련된 함에 넣어주세요. <br />* 저희가
          알아볼 수 있는 이름을 남겨주세요.
        </p>
      </div>
    </section>
  );
};
