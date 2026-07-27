import { useEffect, useState } from "react";
import { Landing } from "./components/Landing";
import { ScrollAni } from "./components/ScrollAni";
import { Message } from "./components/Message";
import Letter from "./components/Letter";

function App() {
  const [showLanding, setShowLanding] = useState(true);

  useEffect(() => {
    document.body.style.overflow = showLanding ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [showLanding]);

  return (
    <>
      {showLanding && <Landing onComplete={() => setShowLanding(false)} />}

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

      <section className="section sec03">우리의 결혼식에 초대합니다.</section>

      <section className="section sec04">
        <h2>날짜</h2>
        <p>2026</p>
        <p>토요일 낮 12시</p>
        캘린더
        <p>남은 날짜</p>
        <p>승하, 소정의 결혼식이 1일 남았습니다.</p>
      </section>

      <section className="section sec05">
        <h2>오시는 길</h2>
        <p>NC 어쩌구</p>
        <p>경기도 성남시 어쩌구</p>
        <p>전화번호</p>
        지도
        <h3>네비게이션</h3>
        <p>원하는 앱을 선택하면 길안내가 시작됩니다.</p>
        <button>네이버지도</button>
        <button>티맵</button>
        <button>카카오맵</button>
        <h3>지하철</h3>
        <p>판교역 어쩌구</p>
        <h3>버스</h3>
        <p>1번 어쩌꾸</p>
      </section>

      <section className="section sec06">
        <h2>웨딩 갤러리</h2>
        스오ㅏ이퍼
      </section>

      <section className="section sec07">
        <h2>방명록</h2>글
      </section>

      <section className="section sec08">
        <h2>마음 전하실 곳</h2>
        <p>
          참석하기 어려운 분들을 위해 계좌번호를 기재하였습니다. 너그러운
          마음으로 양해 부탁드립니다.{" "}
        </p>
        <div className="box">신부측 어쩌구</div>
        <div className="box">신랑측 어쩌구</div>
      </section>
    </>
  );
}

export default App;
