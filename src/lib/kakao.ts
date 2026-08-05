interface KakaoShareLink {
  mobileWebUrl: string;
  webUrl: string;
}

interface KakaoShareButton {
  title: string;
  link: KakaoShareLink;
}

interface KakaoFeedTemplate {
  objectType: "feed";
  content: {
    title: string;
    description: string;
    imageUrl: string;
    link: KakaoShareLink;
  };
  buttons: KakaoShareButton[];
}

interface KakaoSdk {
  init: (key: string) => void;
  isInitialized: () => boolean;
  Share: {
    sendDefault: (template: KakaoFeedTemplate) => void;
  };
}

declare global {
  interface Window {
    Kakao?: KakaoSdk;
  }
}

const KAKAO_SDK_SRC = "https://t1.kakaocdn.net/kakao_js_sdk/2.7.4/kakao.min.js";

let sdkLoadPromise: Promise<KakaoSdk> | null = null;

function loadKakaoSdk(): Promise<KakaoSdk> {
  if (window.Kakao) {
    return Promise.resolve(window.Kakao);
  }

  if (!sdkLoadPromise) {
    sdkLoadPromise = new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = KAKAO_SDK_SRC;
      script.async = true;
      script.onload = () => {
        if (window.Kakao) {
          resolve(window.Kakao);
        } else {
          reject(new Error("Kakao SDK 로드에 실패했습니다."));
        }
      };
      script.onerror = () =>
        reject(new Error("Kakao SDK 로드에 실패했습니다."));
      document.head.appendChild(script);
    });
  }

  return sdkLoadPromise;
}

async function getKakao(): Promise<KakaoSdk> {
  const kakao = await loadKakaoSdk();

  if (!kakao.isInitialized()) {
    kakao.init(import.meta.env.VITE_KAKAO_JS_KEY);
  }

  return kakao;
}

export async function shareInviteLink(inviteUrl: string, guestName: string) {
  const kakao = await getKakao();
  const finalInviteUrl = `${inviteUrl}?to=${guestName}`;

  kakao.Share.sendDefault({
    objectType: "feed",
    content: {
      title: `저희 결혼식에 ${guestName}님을 초대합니다.`,
      description: `일시: 2026년 12월 12일 (토) 낮 12시 \n장소: 엔씨 B1 컨벤션 홀`,
      imageUrl: `${import.meta.env.VITE_SITE_URL}/image/thumbnail.jpg?v=1`,
      link: {
        mobileWebUrl: finalInviteUrl,
        webUrl: finalInviteUrl,
      },
    },
    buttons: [
      {
        title: "청첩장 보기",
        link: {
          mobileWebUrl: finalInviteUrl,
          webUrl: finalInviteUrl,
        },
      },
    ],
  });
}
