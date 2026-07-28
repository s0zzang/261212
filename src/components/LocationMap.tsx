import { useEffect, useRef, useState } from "react";
import { loadKakaoMaps } from "../lib/kakaoMap";

interface LocationMapProps {
  address: string;
}

export function LocationMap({ address }: LocationMapProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    let cancelled = false;

    loadKakaoMaps()
      .then((maps) => {
        if (cancelled || !containerRef.current) return;

        const geocoder = new maps.services.Geocoder();
        geocoder.addressSearch(address, (result, status) => {
          if (cancelled) return;

          if (status !== maps.services.Status.OK || result.length === 0) {
            setError(true);
            return;
          }

          const center = new maps.LatLng(
            Number(result[0].y),
            Number(result[0].x),
          );
          const map = new maps.Map(containerRef.current!, {
            center,
            level: 3,
          });
          new maps.Marker({ map, position: center });
        });
      })
      .catch(() => {
        if (!cancelled) setError(true);
      });

    return () => {
      cancelled = true;
    };
  }, [address]);

  if (error) {
    return (
      <div className="text-sm flex h-80 w-full items-center justify-center bg-surface text-muted">
        지도를 불러오지 못했습니다.
      </div>
    );
  }

  return <div ref={containerRef} className="h-80 w-full bg-surface" />;
}
