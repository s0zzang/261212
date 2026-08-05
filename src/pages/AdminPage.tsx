import { useState, type FormEvent } from "react";
import { shareInviteLink } from "../lib/kakao";

const SESSION_KEY = "invite-admin-authed";

function AdminPage() {
  const [authed, setAuthed] = useState(
    () => sessionStorage.getItem(SESSION_KEY) === "true",
  );
  const [password, setPassword] = useState("");
  const [passwordError, setPasswordError] = useState(false);

  const [guestName, setGuestName] = useState("");
  const [copied, setCopied] = useState(false);

  const inviteUrl = guestName
    ? `${import.meta.env.VITE_SITE_URL}/?to=${encodeURIComponent(guestName)}`
    : "";

  function handlePasswordSubmit(e: FormEvent) {
    e.preventDefault();

    if (password === import.meta.env.VITE_ADMIN_PASSWORD) {
      sessionStorage.setItem(SESSION_KEY, "true");
      setAuthed(true);
      setPasswordError(false);
    } else {
      setPasswordError(true);
    }
  }

  async function handleCopy() {
    await navigator.clipboard.writeText(inviteUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  async function handleKakaoShare() {
    await shareInviteLink(inviteUrl, guestName);
  }

  if (!authed) {
    return (
      <div className="mx-auto flex max-w-sm flex-col gap-4 p-8">
        <h1 className="text-lg font-semibold">비밀번호 확인</h1>
        <form onSubmit={handlePasswordSubmit} className="flex flex-col gap-2">
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="rounded border px-3 py-2"
            placeholder="비밀번호"
            autoFocus
          />
          {passwordError && (
            <p className="text-sm text-red-500">비밀번호가 틀렸습니다.</p>
          )}
          <button type="submit" className="rounded bg-black py-2 text-white">
            확인
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="mx-auto flex max-w-sm flex-col gap-4 p-8">
      <h1 className="text-lg font-semibold">초대장 링크 보내기</h1>

      <label className="flex flex-col gap-1">
        <span className="text-sm text-gray-600">받는 분 이름</span>
        <input
          type="text"
          value={guestName}
          onChange={(e) => setGuestName(e.target.value)}
          className="rounded border px-3 py-2"
          placeholder="예) 홍길동"
          autoFocus
        />
      </label>

      {inviteUrl && (
        <>
          <div className="flex flex-col gap-1">
            <span className="text-sm text-gray-600">생성된 링크</span>
            <p className="break-all rounded border bg-gray-50 px-3 py-2 text-sm">
              {inviteUrl}
            </p>
          </div>

          <button
            type="button"
            onClick={handleCopy}
            className="rounded border py-2"
          >
            {copied ? "복사됨" : "링크 복사"}
          </button>

          <button
            type="button"
            onClick={handleKakaoShare}
            className="rounded bg-[#FEE500] py-2 font-medium text-black"
          >
            카카오톡 공유하기
          </button>
        </>
      )}
    </div>
  );
}

export default AdminPage;
