"use client";
import { createActionAccount } from "@/src/actions/account/account-create-action";
import { updateActionAccount } from "@/src/actions/account/account-update-action";
import { useAccounts } from "@/src/hooks/useAppData";
import { useModalEditStore } from "@/src/store/useModalEditStore";
import { useModalStore } from "@/src/store/useModalStore";
import {
  AccountFormState,
  AccountInterface,
  initialStateAccount,
} from "@/src/types/account-type";
import { useActionState, useEffect } from "react";
import { toast } from "react-toastify";
import { InputForm } from "../InputForm";

type FormAccountProps = {
  accountState?: AccountInterface;
  mode: "create" | "update";
};

export function FormAccount({ accountState, mode }: FormAccountProps) {
  const { closeModal } = useModalStore();
  const { closeModalEdit } = useModalEditStore();
  const { refreshAccount } = useAccounts();

  let defaultState: AccountInterface;

  if (accountState && mode === "update") {
    defaultState = accountState;
  } else {
    defaultState = initialStateAccount;
  }

  const initialStateAction: AccountFormState = {
    success: false,
    state: defaultState,
  };

  const actionMap = {
    update: updateActionAccount,
    create: createActionAccount,
  };

  const [state, action, isPending] = useActionState(
    actionMap[mode],
    initialStateAction
  );

  useEffect(() => {
    toast.dismiss();
    if (state.success) {
      toast.success(state.message);
      refreshAccount();
      if (mode === "create") closeModal();
      if (mode === "update") closeModalEdit();
    } else if (state.errors) {
      Object.values(state.errors).forEach((errors) => {
        errors.forEach((message) => toast.error(message));
      });
    }
  }, [state]);

  return (
    <form action={action} className="flex flex-col gap-4">
      <div className="text-center my-2 text-lg">
        {mode === "create" && <h1>Create Bancary Account</h1>}
        {mode === "update" && <h1>Update Bancary Account</h1>}
      </div>

      {mode === "update" && (
        <InputForm
          type="text"
          name="_id"
          id="_id"
          value={accountState?._id ?? ""}
          disabled={isPending}
          hidden={true}
          readOnly={true}
        />
      )}

      <InputForm
        label="Account Name:"
        type="text"
        id="name"
        name="name"
        value={state.state.name}
        disabled={isPending}
        placeholder="Example: Itaú"
      />

      <InputForm
        label="Balance:"
        id="balance"
        name="balance"
        type="number"
        placeholder="Example: 2500"
        disabled={isPending}
        value={state.state.balance}
      />

      <div className="flex items-center gap-2">
        <label htmlFor="type">Type:</label>
        <select
          name="type"
          id="type"
          className="bg-blue-200 border border-zinc-500 p-1 rounded-sm"
          defaultValue={state.state?.type}
          disabled={isPending}
        >
          <option value="debit">Debit</option>
          <option value="credit">Credit</option>
        </select>
      </div>

      <div className="flex items-center gap-2">
        <label htmlFor="currency">Currency:</label>
        <select
          name="currency"
          id="currency"
          className="bg-blue-200 border border-zinc-500 p-1 rounded-sm"
          defaultValue={state.state?.currency}
          disabled={isPending}
        >
          <option value="BRL">BRL</option>
          <option value="USD">USD</option>
          <option value="EUR">EUR</option>
          <option value="JPY">JPY</option>
          <option value="ARS">ARS</option>
        </select>
      </div>

      <div className="flex justify-end items-center gap-2">
        {mode === "create" ? (
          <button
            type="button"
            onClick={() => closeModal()}
            className="px-3 py-1 border-2 rounded-sm border-blue-400 cursor-pointer"
            disabled={isPending}
          >
            Cancel
          </button>
        ) : (
          <button
            type="button"
            onClick={() => closeModalEdit()}
            className="px-3 py-1 border-2 rounded-sm border-blue-400 cursor-pointer"
            disabled={isPending}
          >
            Cancel
          </button>
        )}

        <button
          type="submit"
          className="bg-blue-300 px-3 py-1 rounded-sm border-2 border-blue-400 cursor-pointer"
          disabled={isPending}
        >
          {mode === "create" && <span>create</span>}
          {mode === "update" && <span>update</span>}
        </button>
      </div>
    </form>
  );
}
