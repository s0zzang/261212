import { SectionTitle } from "./common/SectionTitle";

const Letter = () => {
  return (
    <>
      <section className="sec-letter relative pb-20">
        <SectionTitle eyebrow="history" title="8년동안" />

        <div className="flex flex-col gap-18 px-4">
          <div className="flex flex-col items-center gap-3 text-3xl text-black/70">
            <span className="leading-0">-</span>
            {/* <span className="leading-0">.</span>
              <span className="leading-0">.</span>
              <span className="leading-0">.</span> */}
          </div>
          <div className="year flex flex-col gap-1">
            <span className="font-anonymous-pro mb-3 ml-1">2017.12.26.</span>
            <div className="flex justify-between">
              <img src="/image/sec02/letter_2017.svg" alt="" />
              <img
                src="/image/sec02/picture_2017.svg"
                // className="img-picture-parallax -mb-9 [--parallax-distance:1.5rem]"
                alt=""
              />
            </div>
          </div>
          <div className="year relative flex flex-col">
            <img
              src="/image/sec02/picture_2018.svg"
              className="img-picture-parallax absolute -bottom-10 -z-1 [--parallax-distance:-1.5rem]"
              alt=""
            />
            <div className="flex items-start justify-start">
              <img
                src="/image/sec02/ico_quotes.svg"
                className="translate-x-[150%] -translate-y-full"
                alt=""
              />
              <img src="/image/sec02/letter_2018.svg" alt="" />
            </div>
            <span className="font-anonymous-pro mt-5 mr-2 ml-auto">
              2018.10.08.
            </span>
          </div>
          <div className="year flex flex-col items-center gap-2">
            <img src="/image/sec02/letter_2020.svg" alt="" />
            <img src="/image/sec02/picture_2020.svg" alt="" />
            <span className="font-anonymous-pro mx-auto mt-2">2020.05.28.</span>
          </div>
          <div className="year -mt-5">
            <img
              src="/image/sec02/picture_2022.svg"
              // className="img-picture-parallax relative -bottom-10 -z-1 [--parallax-distance:2rem]"
              alt=""
            />
            <div className="-mt-9.5 flex flex-col items-end justify-start gap-3">
              <img
                src="/image/sec02/ico_quotes.svg"
                className="rotate-180"
                alt=""
              />
              <img src="/image/sec02/letter_2022.svg" className="z-1" alt="" />
              <span className="font-anonymous-pro">2022.12.26.</span>
            </div>
          </div>
          <div className="year">
            <img src="/image/sec02/letter_2024.svg" alt="" />
            <div className="flex items-start justify-between">
              <span className="font-anonymous-pro mt-5 ml-2">2024.12.31.</span>
              <img
                src="/image/sec02/picture_2024.svg"
                className="-mt-3 ml-auto"
                alt=""
              />
            </div>
          </div>
          <div className="-my-5 flex flex-col items-center gap-3 text-3xl text-black/70">
            <span className="leading-0">-</span>
            {/* <span className="leading-0">.</span>
          <span className="leading-0">.</span>
          <span className="leading-0">.</span> */}
          </div>
        </div>
      </section>
    </>
  );
};

export default Letter;
