import { SectionTitle } from "./common/SectionTitle";

export const Thanks = () => {
  return (
    <section className="section sec-thanks pt-4 text-center">
      <SectionTitle title="" eyebrow="thanks" />

      <p className="text-sm text-gray-500">
        저희 두 사람의 새로운 시작을
        <br />
        따뜻한 마음으로 축복해주셔서 감사합니다.
      </p>

      <p className="font-windsong mt-6 text-3xl text-gray-500">
        Seungha &amp; Sojeong
      </p>
    </section>
  );
};
