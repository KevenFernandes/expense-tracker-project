import { deleteUserAction } from "@/src/actions/user/delete-user-action";
import { deleteSession } from "@/src/lib/session";
import { StateFormDeleteUser } from "@/src/types/user-type";
import { redirect } from "next/navigation";
import { useActionState, useEffect } from "react";
import { toast } from "react-toastify";

type FormDeleteProps = {
  setOpenDeleteModal: (value: boolean) => void;
};

const initialStateDeleteUser: StateFormDeleteUser = {
  success: false,
  state: {
    password: "",
  },
};

export function FormDelete({ setOpenDeleteModal }: FormDeleteProps) {
  const [state, action, isPending] = useActionState(
    deleteUserAction,
    initialStateDeleteUser
  );

  useEffect(() => {
    if (state.success) {
      toast.success(state.message);
      const timer = setTimeout(async () => {
        await deleteSession();
        redirect("/");
      }, 6000);
      return () => clearTimeout(timer);
    } else if (state.errors) {
      Object.values(state.errors).forEach((err) => {
        err.forEach((msg) => toast.error(msg));
      });
    }
  }, [state]);

  return (
    <form
      action={action}
      className="absolute top-0 left-0 bg-blue-400 w-full min-h-full flex items-center justify-between px-2 rounded-sm gap-4"
    >
      <p className="font-semibold text-red-700">Are you sure?</p>
      <div className="flex items-center gap-2 flex-1 justify-between">
        <div className="w-full">
          <input
            type="password"
            name="password"
            className="bg-zinc-200 rounded-md py-1 px-2 w-full"
            placeholder="Enter your password"
            disabled={isPending}
          />
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            className="bg-green-600 py-1 px-2 rounded-sm cursor-pointer hover:bg-green-500 transition-all"
            onClick={() => setOpenDeleteModal(false)}
            disabled={isPending}
          >
            no
          </button>
          <button
            type="submit"
            className="bg-red-500 py-1 px-2 rounded-sm cursor-pointer hover:bg-red-400 transition-all"
            disabled={isPending}
          >
            yes
          </button>
        </div>
      </div>
    </form>
  );
}
