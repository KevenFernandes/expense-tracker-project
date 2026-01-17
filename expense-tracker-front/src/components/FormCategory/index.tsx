import { createCategoryAction } from "@/src/actions/categoty/category-create-action";
import { updateCategoryAction } from "@/src/actions/categoty/category-update-action";
import { useCategory } from "@/src/hooks/useAppData";
import { colorsStyleMap, iconsMap } from "@/src/shared/constants";
import { useModalEditStore } from "@/src/store/useModalEditStore";
import { useModalStore } from "@/src/store/useModalStore";
import {
  CategoryInterface,
  CategoryFormState,
  initialStateCategory,
} from "@/src/types/category-type";
import clsx from "clsx";
import { useActionState, useEffect, useState } from "react";
import { toast } from "react-toastify";
import { InputForm } from "../InputForm";

type FormCategoryProps = {
  stateCategory?: CategoryInterface;
  mode: "create" | "update";
};

export function FormCategory({ stateCategory, mode }: FormCategoryProps) {
  const { closeModal } = useModalStore();
  const { closeModalEdit } = useModalEditStore();
  const { refreshCategory } = useCategory();

  const [iconSelected, setIconSelected] = useState<string>(
    stateCategory ? stateCategory.icon : Object.keys(iconsMap)[0]
  );

  let defaultState: CategoryInterface;

  if (mode === "update" && stateCategory) {
    defaultState = stateCategory;
  } else {
    defaultState = initialStateCategory;
  }

  const initialState: CategoryFormState = {
    success: false,
    state: defaultState,
    errors: {},
    message: "",
  };

  const actionMap = {
    create: createCategoryAction,
    update: updateCategoryAction,
  };

  const [state, action, isPending] = useActionState(
    actionMap[mode],
    initialState
  );

  useEffect(() => {
    if (state.success) {
      toast.dismiss();
      toast.success(state.message);
      refreshCategory();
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
        {mode === "create" && <h1>Create New Category</h1>}

        {mode === "update" && <h1>Edit</h1>}
      </div>

      {stateCategory && (
        <InputForm
          type="text"
          name="_id"
          id="_id"
          value={stateCategory._id ?? ""}
          readOnly={true}
          hidden={true}
          disabled={isPending}
        />
      )}

      <InputForm
        label="Category Name:"
        type="text"
        name="name"
        id="name"
        value={state.state.name}
        placeholder="Example: Fitness"
        disabled={isPending}
      />

      <div className="flex gap-2 items-center">
        <label htmlFor="icon">Icon: </label>

        <div className="flex gap-2 items-center flex-wrap">
          {Object.entries(iconsMap).map(([key, value]) => {
            const Icon = value;
            return (
              <div
                key={key}
                className="flex gap-2 items-center border p-1 rounded-sm bg-blue-200 has-checked:bg-amber-400"
              >
                <label htmlFor={key}>
                  <Icon />
                </label>
                <input
                  type="radio"
                  name="icon"
                  id={key}
                  value={key}
                  checked={key === iconSelected}
                  onChange={(e) => {
                    setIconSelected(e.target.value);
                  }}
                  className="hidden"
                  disabled={isPending}
                />
              </div>
            );
          })}
        </div>
      </div>

      <div className="flex gap-2">
        <div>
          <span>Color:</span>
        </div>
        <div className="flex gap-2 items-center">
          {Object.entries(colorsStyleMap).map(([key, value]) => {
            return (
              <div key={key} className="flex">
                <input
                  type="radio"
                  name="color"
                  id={key}
                  value={key}
                  hidden
                  className="peer"
                  defaultChecked={key === stateCategory?.color}
                  disabled={isPending}
                />
                <label
                  htmlFor={key}
                  className={clsx(
                    "w-5 h-5 flex cursor-pointer",
                    value,
                    "peer-checked:ring-offset-1",
                    "peer-checked:ring-2 peer-checked:rounded-sm"
                  )}
                ></label>
              </div>
            );
          })}
        </div>
      </div>

      <div>
        <label htmlFor="type">Type: </label>
        <select
          name="type"
          id="type"
          className="bg-blue-200 rounded-sm border border-zinc-500 pl-1 placeholder:text-sm py-1"
          defaultValue={state.state?.type}
          disabled={isPending}
        >
          <option value="expense">Expense</option>
          <option value="income">Income</option>
          <option value="transfer">Transfer</option>
        </select>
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
