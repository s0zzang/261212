function isIOS(): boolean {
  return /iPad|iPhone|iPod/.test(navigator.userAgent);
}

function openWithFallback(appUrl: string, fallbackUrl: string) {
  const start = Date.now();

  const fallbackTimer = window.setTimeout(() => {
    if (Date.now() - start < 2000) {
      window.open(fallbackUrl, "_blank", "noopener,noreferrer");
    }
  }, 1500);

  const cancelFallback = () => window.clearTimeout(fallbackTimer);
  window.addEventListener("pagehide", cancelFallback, { once: true });
  document.addEventListener(
    "visibilitychange",
    function onVisibilityChange() {
      if (document.hidden) {
        cancelFallback();
        document.removeEventListener("visibilitychange", onVisibilityChange);
      }
    },
    { once: true },
  );

  window.location.href = appUrl;
}

export function openNaverMap(address: string) {
  const appUrl = `nmap://search?query=${encodeURIComponent(address)}&appname=${window.location.hostname}`;
  const fallbackUrl = `https://map.naver.com/p/search/${encodeURIComponent(address)}`;
  openWithFallback(appUrl, fallbackUrl);
}

export function openTmap(address: string) {
  const appUrl = `tmap://search?name=${encodeURIComponent(address)}`;
  const fallbackUrl = isIOS()
    ? "https://apps.apple.com/kr/app/tmap/id431589174"
    : "https://play.google.com/store/apps/details?id=com.skt.tmap.ku";
  openWithFallback(appUrl, fallbackUrl);
}

export function openKakaoMap(address: string) {
  const appUrl = `kakaomap://search?q=${encodeURIComponent(address)}`;
  const fallbackUrl = `https://map.kakao.com/link/search/${encodeURIComponent(address)}`;
  openWithFallback(appUrl, fallbackUrl);
}
