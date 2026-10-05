import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Landing } from "../components/Landing";
import { BgmButton } from "../components/BgmButton";
import { SideCover } from "../components/SideCover";
import { ScrollAni } from "../components/ScrollAni";
import { Calendar } from "../components/Calendar";
import { Message } from "../components/Message";
import Letter from "../components/Letter";
import { Map } from "../components/Map";
import { Gallery } from "../components/Gallery";
import { Guestbook } from "../components/Guestbook";
import { Account } from "../components/Account";
import { Thanks } from "../components/Thanks";
import { ClosingNotice } from "../components/ClosingNotice";
import { Reveal } from "../components/common/Reveal";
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
    <div className="flex flex-col gap-20 pb-20">
      {showLanding && (
        <Landing
          onComplete={() => setShowLanding(false)}
          guestName={guestName}
        />
      )}

      <SideCover />
      <BgmButton />

      {/* <Landing /> */}
      <ScrollAni />

      <Reveal>
        <Message />
      </Reveal>

      <Reveal>
        <Calendar />
      </Reveal>

      <Reveal>
        <Map />
      </Reveal>

      <Reveal>
        <Letter />
      </Reveal>

      <Reveal>
        <Gallery />
      </Reveal>

      <Reveal>
        <Guestbook />
      </Reveal>

      <Reveal>
        <Account />
      </Reveal>

      <Reveal>
        <Thanks />
      </Reveal>
    </div>
  );
}

export default InvitePage;
