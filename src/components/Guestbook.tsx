import { SectionTitle } from "./common/SectionTitle";

export const Guestbook = () => {
  return (
    <section className="section sec07">
      <SectionTitle eyebrow="Guestbook" title="방명록" />

      <div className="mb-6 flex flex-col gap-2 text-center text-sm text-gray-500">
        <p className="">
          방명록을 따로 마련하는 대신, <br />
          <strong>청첩장 뒷면</strong>에 메시지를 남길 수 있도록 준비했습니다.
        </p>
        <p className="mb-6 text-center text-sm text-gray-500">
          번거로우시더라도 한 줄 적어주시면, <br />
          그 정성에 비할 수는 없지만
          <br />
          추첨을 통해 <strong>작은 선물</strong>을 드리려 합니다.
        </p>
      </div>

      <img
        src="/image/guestbook/back.jpg"
        alt="청첩장 뒷면 방명록 작성 안내"
        className="w-full"
      />
    </section>
  );
};
