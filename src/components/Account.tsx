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
      { name: "박미숙", bank: "농협", number: "221014-56-011541" },
      { name: "이승하", bank: "카카오뱅크", number: "3333-06-7662994" },
    ],
  },
  {
    label: "신부측",
    accounts: [
      { name: "박효숙", bank: "기업은행", number: "010-4922-3395" },
      { name: "이소정", bank: "카카오뱅크", number: "3333-05-3854430" },
    ],
  },
];

export const Account = () => {
  const [openLabels, setOpenLabels] = useState<Set<string>>(new Set());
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

      <div className="flex flex-col">
        <hr className="border-gray-300" />

        {ACCOUNT_GROUPS.map((group) => {
          const isOpen = openLabels.has(group.label);

          function toggleOpen() {
            setOpenLabels((prev) => {
              const next = new Set(prev);
              if (next.has(group.label)) {
                next.delete(group.label);
              } else {
                next.add(group.label);
              }
              return next;
            });
          }

          return (
            <div key={group.label}>
              <button
                type="button"
                onClick={toggleOpen}
                className="flex w-full items-center justify-between py-4"
              >
                <span className="text-sm">{group.label}</span>
                <span className="mr-2 text-3xl font-light text-gray-500 opacity-70">
                  {isOpen ? "−" : "+"}
                </span>
              </button>

              <div
                className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                  isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                }`}
              >
                <div className="overflow-hidden">
                  <div className="flex flex-col gap-4 pb-5">
                    {group.accounts.map((account) => {
                      const key = `${group.label}-${account.name}`;
                      return (
                        <div
                          key={key}
                          className="flex items-center justify-between gap-4"
                        >
                          <div className="flex items-center gap-3">
                            <p className="text-sm font-medium">
                              {account.name}
                            </p>
                            <p className="text-sm text-gray-500">
                              {account.bank} {account.number}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleCopy(key, account.number)}
                            className="text-subtitle shrink-0 border border-black/20 bg-white/50 px-2 py-1 tracking-widest text-gray-500 uppercase"
                          >
                            {copiedKey === key ? "copied!" : "copy"}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              <hr className="border-gray-300" />
            </div>
          );
        })}
      </div>
    </section>
  );
};
