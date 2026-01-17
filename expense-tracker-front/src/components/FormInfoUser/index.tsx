import { useModalEditStore } from "@/src/store/useModalEditStore";
import { useActionState, useEffect } from "react";
import { StateFormUserInfo } from "@/src/types/user-type";
import { updateInfoAction } from "@/src/actions/user/update-info-action";
import { useUserInfo } from "@/src/hooks/useAppData";
import { toast } from "react-toastify";
import { InputForm } from "../InputForm";

const initialState: StateFormUserInfo = {
  success: false,
  state: {
    username: "",
    email: "",
  },
};

export function FormInfoUser() {
  const { closeModalEdit } = useModalEditStore();
  const { refreshUserInfo, userInfo, errors, isLoading } = useUserInfo();

  const [state, action, isPending] = useActionState(
    updateInfoAction,
    initialState
  );

  useEffect(() => {
    if (state.success) {
      toast.success(state.mesage);
      refreshUserInfo();
    } else if (state.errors) {
      Object.values(state.errors).forEach((erros) => {
        erros.forEach((message) => toast.error(message));
      });
    }
  }, [state]);

  return (
    <>
      <form action={action} className="flex flex-col gap-4">
        <div>
          <h1 className="text-center my-2 text-lg">Update username/email</h1>

          {isLoading && <p>carregando dados</p>}

          {userInfo ? (
            <div className="flex gap-4 justify-center text-sm">
              <p>
                <span className="font-semibold">Username:</span>{" "}
                {userInfo.username}
              </p>
              <p>
                <span className="font-semibold">Email:</span> {userInfo.email}
              </p>
            </div>
          ) : (
            <div className="flex gap-4 justify-center text-sm">
              <p>{errors ? <>{errors}</> : "error fetching data"}</p>
            </div>
          )}
        </div>

        <InputForm
          label="Username:"
          type="text"
          id="username"
          name="username"
          disabled={isPending}
          value={""}
        />

        <InputForm
          label="Email:"
          type="text"
          id="email"
          name="email"
          disabled={isPending}
          value={""}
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
    </>
  );
}
