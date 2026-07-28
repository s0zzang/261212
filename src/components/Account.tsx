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
      { name: "이건춘", bank: "하나은행", number: "020-0200-0000" },
      { name: "박효숙", bank: "하나은행", number: "020-0200-0000" },
    ],
  },
  {
    label: "신부측",
    accounts: [
      { name: "이건춘", bank: "하나은행", number: "020-0200-0000" },
      { name: "박효숙", bank: "하나은행", number: "020-0200-0000" },
    ],
  },
];

export const Account = () => {
  return (
    <section className="section sec08">
      <SectionTitle eyebrow="Account" title="마음 전하실 곳" />

      <p className="text-muted mb-9 text-center text-sm">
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
              <p className="text-md text-ink font-bold">{group.label}</p>
            </div>

            <div className="flex flex-col">
              {group.accounts.map((account, index) => (
                <div key={`${group.label}-${account.name}`}>
                  <div className="flex flex-col gap-1 py-4">
                    <p className="text-md text-ink font-bold">
                      {account.name}
                    </p>
                    <p className="text-sm text-muted">
                      {account.bank} {account.number}
                    </p>
                  </div>
                  {index < group.accounts.length - 1 && (
                    <hr className="border-surface" />
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
