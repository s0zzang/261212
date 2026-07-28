interface KakaoLatLng {
  getLat: () => number;
  getLng: () => number;
}

interface KakaoMapInstance {
  setCenter: (latlng: KakaoLatLng) => void;
}

interface KakaoGeocodeResult {
  x: string;
  y: string;
}

interface KakaoGeocoder {
  addressSearch: (
    address: string,
    callback: (result: KakaoGeocodeResult[], status: string) => void,
  ) => void;
}

interface KakaoMapsNamespace {
  load: (callback: () => void) => void;
  LatLng: new (lat: number, lng: number) => KakaoLatLng;
  Map: new (
    container: HTMLElement,
    options: { center: KakaoLatLng; level: number },
  ) => KakaoMapInstance;
  Marker: new (options: {
    map: KakaoMapInstance;
    position: KakaoLatLng;
  }) => unknown;
  services: {
    Geocoder: new () => KakaoGeocoder;
    Status: { OK: string };
  };
}

declare global {
  interface Window {
    kakao?: { maps: KakaoMapsNamespace };
  }
}

const KAKAO_MAP_SDK_SRC = `https://dapi.kakao.com/v2/maps/sdk.js?appkey=${import.meta.env.VITE_KAKAO_JS_KEY}&autoload=false&libraries=services`;

let mapSdkLoadPromise: Promise<KakaoMapsNamespace> | null = null;

export function loadKakaoMaps(): Promise<KakaoMapsNamespace> {
  if (window.kakao?.maps) {
    return Promise.resolve(window.kakao.maps);
  }

  if (!mapSdkLoadPromise) {
    mapSdkLoadPromise = new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = KAKAO_MAP_SDK_SRC;
      script.async = true;
      script.onload = () => {
        if (!window.kakao) {
          reject(new Error("Kakao Maps SDK 로드에 실패했습니다."));
          return;
        }
        window.kakao.maps.load(() => resolve(window.kakao!.maps));
      };
      script.onerror = () =>
        reject(new Error("Kakao Maps SDK 로드에 실패했습니다."));
      document.head.appendChild(script);
    });
  }

  return mapSdkLoadPromise;
}
