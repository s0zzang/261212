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

      <Map />

      <Gallery />

      <Guestbook />

      <Account />
    </div>
  );
}

export default InvitePage;
