const Letter = () => {
  return (
    <section className="sec-letter relative -mt-20 flex flex-col gap-20 px-4 py-20">
      <div className="year flex justify-between">
        <img src="/image/sec02/letter_2017.svg" alt="" />
        <img
          src="/image/sec02/picture_2017.svg"
          className="img-picture-parallax -mb-9 [--parallax-distance:1.5rem]"
          alt=""
        />
      </div>
      <div className="year relative">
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
      </div>
      <div className="year mt-5 flex flex-col items-center gap-2">
        <img src="/image/sec02/letter_2020.svg" alt="" />
        <img src="/image/sec02/picture_2020.svg" alt="" />
      </div>
      <div className="year -mt-15">
        <img
          src="/image/sec02/picture_2022.svg"
          className="img-picture-parallax relative -bottom-10 -z-1 [--parallax-distance:2rem]"
          alt=""
        />
        <div className="flex flex-col items-end justify-start gap-3">
          <img
            src="/image/sec02/ico_quotes.svg"
            className="rotate-180"
            alt=""
          />
          <img src="/image/sec02/letter_2022.svg" className="z-1" alt="" />
        </div>
      </div>
      <div className="year">
        <img src="/image/sec02/letter_2024.svg" alt="" />
        <img
          src="/image/sec02/picture_2024.svg"
          className="-mt-3 ml-auto"
          alt=""
        />
      </div>
    </section>
  );
};

export default Letter;
