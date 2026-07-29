import { SectionTitle } from "./common/SectionTitle";
import { LocationMap } from "./LocationMap";
import { openKakaoMap, openNaverMap, openTmap } from "../lib/mapLinks";

export const Map = () => {
  const VENUE_ADDRESS = "경기 성남시 분당구 대왕판교로644번길 12";

  return (
    <section className="section">
      <SectionTitle eyebrow="Location" title="오시는 길" />

      <div className="flex flex-col gap-8">
        <div className="flex flex-col items-center gap-1 text-center">
          <p className="text-ink text-lg font-bold">엔씨, 지하 1층 컨벤션 홀</p>
          <p className="text-muted text-sm">{VENUE_ADDRESS}</p>
        </div>

        <LocationMap address={VENUE_ADDRESS} />

        <div className="flex flex-col gap-2">
          <h3 className="text-md text-ink font-bold">내비게이션</h3>
          <p className="text-muted text-sm">
            원하시는 앱을 선택하시면 길안내가 시작됩니다.
          </p>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => openNaverMap(VENUE_ADDRESS)}
              className="bg-surface text-ink flex-1 py-3 text-sm font-bold"
            >
              네이버지도
            </button>
            <button
              type="button"
              onClick={() => openTmap(VENUE_ADDRESS)}
              className="bg-surface text-ink flex-1 py-3 text-sm font-bold"
            >
              티맵
            </button>
            <button
              type="button"
              onClick={() => openKakaoMap(VENUE_ADDRESS)}
              className="bg-surface text-ink flex-1 py-3 text-sm font-bold"
            >
              카카오맵
            </button>
          </div>
        </div>

        <hr className="border-surface" />

        <div className="flex flex-col gap-2">
          <h3 className="text-md text-ink font-bold">지하철</h3>
          <ul className="text-ink flex flex-col gap-1 text-sm font-bold">
            <li className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-blue-500" />
              경강선 판교역 1번 출구
            </li>
            <li className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-rose-500" />
              신분당선 판교역 1번 출구
            </li>
          </ul>
          <p className="text-muted text-sm">
            좌회전 후 동안사거리 횡단보도 건너 360m 직진
          </p>
        </div>

        <div className="flex flex-col gap-1">
          <p className="text-ink text-sm">
            <strong className="font-bold">셔틀버스</strong>{" "}
            <span className="text-muted font-normal">수시 운행</span>
          </p>
          <p className="text-muted text-sm">판교역 1번 출구 앞</p>
        </div>
      </div>
    </section>
  );
};
