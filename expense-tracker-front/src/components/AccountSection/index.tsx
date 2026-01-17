import { PlusIcon } from "lucide-react";
import { SectionTitle } from "../SectionTitle";
import { useModalStore } from "@/src/store/useModalStore";
import { CardSection } from "../CardSection";
import { useAccounts } from "@/src/hooks/useAppData";

export function AccountSection() {
  const { openModal } = useModalStore();
  const { accounts, isLoading, errors } = useAccounts();

  return (
    <section>
      <SectionTitle title="Accounts" />

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
        {accounts.length > 0 ? (
          accounts.map((acc) => (
            <CardSection
              key={acc._id}
              name={acc.name}
              increment={acc.type}
              value={acc.balance}
              type="account"
            />
          ))
        ) : (
          <div className="border border-zinc-300 p-2 rounded-sm shadow flex flex-col gap-2 bg-zinc-200">
            <div className="flex items-center justify-center">
              <p className="text-center text-lg text-blue-400 ">
                {errors && <>{errors}</>}
                {isLoading && <>loading accounts...</>}
                {!errors && !isLoading && <>Create Account</>}
              </p>
            </div>
          </div>
        )}

        <button
          onClick={() => openModal("createAccount")}
          className="border border-zinc-300 p-2 rounded-sm shadow flex cursor-pointer items-center justify-center text-zinc-400"
        >
          <span className="flex items-center text-sm gap-1">
            <PlusIcon size={14} /> New
          </span>
        </button>
      </div>
    </section>
  );
}
