import { useState } from "react";
import { SectionTitle } from "./common/SectionTitle";

interface AccountEntry {
  name: string;
  bank: string;
  number: string;
}

interface AccountGroup {
  label: string;
  accounts: AccountEntry[];
}

const ACCOUNT_GROUPS: AccountGroup[] = [
  {
    label: "신랑측",
    accounts: [
      { name: "이재웅", bank: "하나은행", number: "020-0200-0000" },
      { name: "박미숙", bank: "하나은행", number: "020-0200-0000" },
    ],
  },
  {
    label: "신부측",
    accounts: [{ name: "박효숙", bank: "하나은행", number: "020-0200-0000" }],
  },
];

export const Account = () => {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  async function handleCopy(key: string, number: string) {
    await navigator.clipboard.writeText(number.replace(/-/g, ""));
    setCopiedKey(key);
    setTimeout(
      () => setCopiedKey((prev) => (prev === key ? null : prev)),
      1500,
    );
  }

  return (
    <section className="section sec08">
      <SectionTitle eyebrow="Account" title="마음 전하실 곳" />

      <p className="mb-9 text-center text-sm text-gray-500">
        참석이 어려우신 분들을 위해
        <br />
        계좌번호를 기재하였습니다.
        <br />
        너그러운 마음으로 양해 부탁드립니다.
      </p>

      <div className="flex flex-col gap-9">
        {ACCOUNT_GROUPS.map((group) => (
          <div key={group.label}>
            <div className="bg-surface -mx-(--layout-padding) py-3 text-center">
              <p className="text-sm font-medium">{group.label}</p>
            </div>

            <div className="flex flex-col">
              {group.accounts.map((account, index) => {
                const key = `${group.label}-${account.name}`;
                return (
                  <div key={key}>
                    <div className="flex items-center justify-between gap-4 py-4">
                      <div className="flex gap-4">
                        <p className="text-sm font-medium">{account.name}</p>
                        {/* <span className="text-gray-400">|</span> */}
                        <p className="text-sm text-gray-500">
                          {account.bank} {account.number}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCopy(key, account.number)}
                        className="shrink-0 rounded-sm border border-gray-300 px-3 py-1.5 text-xs font-medium text-gray-600"
                      >
                        {copiedKey === key ? "복사됨" : "복사"}
                      </button>
                    </div>
                    {index < group.accounts.length - 1 && (
                      <hr className="border-gray-400" />
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
