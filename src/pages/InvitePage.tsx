import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Landing } from "../components/Landing";
import { ScrollAni } from "../components/ScrollAni";
import { Message } from "../components/Message";
import Letter from "../components/Letter";
import { Map } from "../components/Map";
import { Gallery } from "../components/Gallery";
import { Guestbook } from "../components/Guestbook";
import { Account } from "../components/Account";
import { ClosingNotice } from "../components/ClosingNotice";
import { isAfterWedding } from "../lib/weddingDate";

interface InvitePageProps {
  forceShow?: boolean;
}

function InvitePage({ forceShow = false }: InvitePageProps) {
  const [showLanding, setShowLanding] = useState(true);
  const [searchParams] = useSearchParams();
  const guestName = searchParams.get("to");

  useEffect(() => {
    document.body.style.overflow = showLanding ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [showLanding]);

  if (isAfterWedding() && !forceShow) {
    return <ClosingNotice />;
  }

  return (
    <div className="flex flex-col gap-20">
      {showLanding && (
        <Landing
          onComplete={() => setShowLanding(false)}
          guestName={guestName}
        />
      )}

      {/* <Landing /> */}
      <ScrollAni />

      <Letter />

      <Message />

      <section className="section sec02">
        <div className="fixed-box">9년의 시간이 지난</div>
        <div className="scroll-box">
          <div className="img-box">
            <p>2017.01</p>
            <img src="/public/image/img.jpg" alt="" />
          </div>
          <div className="img-box">
            <img src="/public/image/img.jpg" alt="" />
          </div>
          <div className="img-box">
            <img src="/public/image/img.jpg" alt="" />
          </div>
          <div className="img-box">
            <img src="/public/image/img.jpg" alt="" />
          </div>
        </div>
      </section>

      <section className="section sec03">
        {guestName
          ? `${guestName}님을 초대합니다.`
          : "우리의 결혼식에 초대합니다."}
      </section>

      <section className="section sec04">
        <h2>날짜</h2>
        <p>2026</p>
        <p>토요일 낮 12시</p>
        캘린더
        <p>남은 날짜</p>
        <p>승하, 소정의 결혼식이 1일 남았습니다.</p>
      </section>

      <Map />

      <Gallery />

      <Guestbook />

      <Account />
    </div>
  );
}

export default InvitePage;
