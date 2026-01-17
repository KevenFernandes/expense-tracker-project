import { expenseCreateAction } from "@/src/actions/expense/expense-create";
import { expenseUpdateAction } from "@/src/actions/expense/expense-update";
import { useAccounts, useCategory, useExpense } from "@/src/hooks/useAppData";
import { useModalEditStore } from "@/src/store/useModalEditStore";
import { useModalStore } from "@/src/store/useModalStore";
import {
  ExpenseFormState,
  ExpenseInterface,
  ExpensePopulateInterface,
  initialStateExpense,
} from "@/src/types/expense-type";
import { formatDate } from "@/src/utils/formatDate";
import { useActionState, useEffect } from "react";
import { toast } from "react-toastify";
import { InputForm } from "../InputForm";

type FormExpenseProps = {
  expenseState?: ExpenseInterface;
  mode: "create" | "update";
};

export function FormExpense({ expenseState, mode }: FormExpenseProps) {
  const { closeModal } = useModalStore();
  const { closeModalEdit } = useModalEditStore();
  const { accounts } = useAccounts();
  const { categorys } = useCategory();
  const { refreshExpense } = useExpense();

  let initialState: ExpenseInterface | ExpensePopulateInterface;

  if (mode === "update" && expenseState) {
    initialState = expenseState;
  } else {
    initialState = initialStateExpense;
  }

  const defaultState: ExpenseFormState = {
    state: initialState,
    success: false,
    message: "",
  };

  const actionMap = {
    create: expenseCreateAction,
    update: expenseUpdateAction,
  };

  const [state, action, isPending] = useActionState(
    actionMap[mode],
    defaultState
  );

  useEffect(() => {
    if (state.success) {
      toast.dismiss();
      toast.success(state.message);
      refreshExpense();
      if (mode === "create") closeModal();
      if (mode === "update") closeModalEdit();
    } else if (state.errors) {
      Object.values(state.errors).forEach((errors) => {
        errors.forEach((messages) => toast.error(messages));
      });
    }
  }, [state]);

  return (
    <form action={action} className="flex flex-col gap-4">
      <div className="text-center my-2 text-lg">
        {mode === "create" && <h1>Create Expense</h1>}
        {mode === "update" && <h1>Edit</h1>}
      </div>

      {expenseState && (
        <InputForm
          type="text"
          name="_id"
          id="_id"
          value={expenseState._id}
          readOnly={true}
          hidden={true}
          disabled={isPending}
        />
      )}

      <InputForm
        label="Description: "
        type="text"
        name="description"
        id="description"
        placeholder="Example: Nextflix"
        value={state.state.description || initialState.description}
        disabled={isPending}
      />

      <div className="flex gap-2 items-center">
        <label htmlFor="account">Account</label>
        <select
          name="account"
          id="account"
          defaultValue={state.state.account}
          className="bg-blue-200 px-2 py-1 border-zinc-500 border rounded-sm"
          disabled={isPending}
        >
          <option value="">empty</option>
          {accounts.length > 0 ? (
            accounts.map((acc) => {
              return (
                <option key={acc._id} value={acc._id} id="account">
                  {acc.name}
                </option>
              );
            })
          ) : (
            <option disabled>no account created</option>
          )}
        </select>
      </div>

      <div className="flex gap-2 items-center">
        <label htmlFor="category">Category</label>
        <select
          name="category"
          id="category"
          className="bg-blue-200 px-2 py-1 border-zinc-500 border rounded-sm"
          defaultValue={state.state.category}
          disabled={isPending}
        >
          <option value="">empty</option>
          {categorys.length > 0 ? (
            categorys.map((cat) => {
              return (
                <option key={cat._id} value={cat._id}>
                  {cat.name}
                </option>
              );
            })
          ) : (
            <option disabled>no category created</option>
          )}
        </select>
      </div>

      <InputForm
        label="Value:"
        type="number"
        id="value"
        name="value"
        placeholder="Example: 1200"
        value={state.state.value}
        min={0}
        disabled={isPending}
      />

      <div className="flex items-center gap-2">
        <label htmlFor="limitDate">Date:</label>

        <input
          type="date"
          id="limitDate"
          name="limitDate"
          defaultValue={
            mode === "update"
              ? formatDate(state.state.limitDate)
              : state.state.limitDate
          }
          className="bg-blue-200 rounded-sm border border-zinc-500 pl-2 placeholder:text-sm py-1"
          disabled={isPending}
        />
      </div>

      <div className="flex gap-4">
        <p>Status:</p>
        <div className="flex items-center gap-1">
          <input
            type="radio"
            id="pending"
            name="status"
            value={"pending"}
            defaultChecked={state.state.status === "pending"}
            disabled={isPending}
          />
          <label htmlFor="pending">pending</label>
        </div>
        <div className="flex items-center gap-1">
          <input
            type="radio"
            id="completed"
            name="status"
            value={"completed"}
            defaultChecked={state.state.status === "completed"}
            disabled={isPending}
          />
          <label htmlFor="completed">completed</label>
        </div>
        <div className="flex items-center gap-1">
          <input
            type="radio"
            id="cancelled"
            name="status"
            value={"cancelled"}
            defaultChecked={state.state.status === "cancelled"}
            disabled={isPending}
          />
          <label htmlFor="cancelled">cancelled</label>
        </div>
      </div>

      <div className="flex justify-end items-center gap-2">
        {mode === "create" ? (
          <button
            onClick={() => closeModal()}
            type="button"
            className="px-3 py-1 border-2 rounded-sm border-blue-400 cursor-pointer"
            disabled={isPending}
          >
            Cancel
          </button>
        ) : (
          <button
            onClick={() => closeModalEdit()}
            type="button"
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
