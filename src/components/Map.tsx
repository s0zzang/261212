import { SectionTitle } from "./common/SectionTitle";
import { LocationMap } from "./LocationMap";
import { openKakaoMap, openNaverMap, openTmap } from "../lib/mapLinks";

export const Map = () => {
  const VENUE_ADDRESS = "경기 성남시 분당구 대왕판교로644번길 12";

  const NAVIGATION_APPS = [
    { label: "네이버지도", onClick: () => openNaverMap(VENUE_ADDRESS) },
    { label: "티맵", onClick: () => openTmap(VENUE_ADDRESS) },
    { label: "카카오맵", onClick: () => openKakaoMap(VENUE_ADDRESS) },
  ];

  return (
    <section className="section">
      <SectionTitle eyebrow="Location" title="오시는 길" />

      <div className="flex flex-col gap-8">
        <div className="flex flex-col items-center gap-1 text-center">
          <p className="black text-md font-medium">엔씨, 지하 1층 컨벤션 홀</p>
          <p className="text-xs tracking-normal text-gray-500">
            {VENUE_ADDRESS}
          </p>
        </div>

        <LocationMap address={VENUE_ADDRESS} />

        <div className="flex flex-col gap-2">
          <h3 className="text-sm font-medium">내비게이션</h3>
          <p className="text-sm text-gray-500">
            원하시는 앱을 선택하시면 길안내가 시작됩니다.
          </p>
          <div className="mt-2 flex gap-2">
            {NAVIGATION_APPS.map(({ label, onClick }) => (
              <button
                key={label}
                type="button"
                onClick={onClick}
                className="flex-1 border border-black/20 bg-white/50 py-2.5 text-center text-xs font-bold"
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <hr className="border-gray-300" />

        <div className="flex flex-col gap-2 text-sm">
          <h3 className="font-medium">지하철</h3>
          <ul className="flex flex-col gap-1 text-gray-500">
            <li className="flex items-center gap-2">
              <span className="aspect-square h-1.5 rounded-full bg-blue-500" />
              경강선 판교역 1번 출구
            </li>
            <li className="flex items-center gap-2">
              <span className="aspect-square h-1.5 rounded-full bg-rose-500" />
              신분당선 판교역 1번 출구
            </li>
          </ul>
          <p className="text-gray-500">
            * 좌회전 후 동안사거리 횡단보도 건너 360m 직진
          </p>
        </div>
        <hr className="border-gray-300" />
        <div className="flex flex-col gap-2 text-sm">
          <h3 className="font-medium">셔틀버스 안내</h3>
          <p className="text-gray-500">판교역 1번 출구 앞, 수시 운행</p>
        </div>
      </div>
    </section>
  );
};
