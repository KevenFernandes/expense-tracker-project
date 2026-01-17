import { updatePasswordAction } from "@/src/actions/user/update-password";
import { useModalEditStore } from "@/src/store/useModalEditStore";
import { StateFormUpdatePassword } from "@/src/types/user-type";
import { useActionState, useEffect } from "react";
import { toast } from "react-toastify";
import { InputForm } from "../InputForm";

const initialStateUpdadePass: StateFormUpdatePassword = {
  success: false,
  state: {
    currentPassword: "",
    newPassword: "",
  },
};

export function FormUpdatePassword() {
  const { closeModalEdit } = useModalEditStore();

  const [state, action, isPending] = useActionState(
    updatePasswordAction,
    initialStateUpdadePass
  );

  useEffect(() => {
    if (state.success) {
      toast.success(state.message);
    } else if (state.errors) {
      Object.values(state.errors).forEach((erros) => {
        erros.forEach((message) => toast.error(message));
      });
    }
  }, [state]);

  return (
    <form action={action} className="flex flex-col gap-4">
      <h1 className="text-center my-2 text-lg">Update Password</h1>

      <InputForm
        label="Current Password:"
        type="password"
        id="currentPassword"
        name="currentPassword"
        value={""}
        disabled={isPending}
      />

      <InputForm
        label="New Password:"
        type="password"
        id="newPassword"
        name="newPassword"
        value={""}
        disabled={isPending}
      />

      <div className="flex justify-end items-center gap-2">
        <button
          onClick={() => closeModalEdit()}
          type="button"
          className="px-3 py-1 border-2 rounded-sm border-blue-400 cursor-pointer"
          disabled={isPending}
        >
          Cancel
        </button>

        <button
          type="submit"
          className="bg-blue-300 px-3 py-1 rounded-sm border-2 border-blue-400 cursor-pointer"
          disabled={isPending}
        >
          update
        </button>
      </div>
    </form>
  );
}
