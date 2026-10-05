export const SideCover = () => {
  return (
    <div className="pointer-events-none fixed top-0 left-0 hidden h-svh w-[calc(100%-var(--layout-right-width))] flex-col justify-end bg-linear-to-t from-black/50 via-black/10 to-transparent p-8 text-white min-[500px]:flex">
      <p className="text-title tracking-wider">저희 결혼식에 초대합니다.</p>
      <p className="text-md mt-0.5 tracking-widest text-white/90">
        2026. 12. 12. (토) PM 12
      </p>
    </div>
  );
};
