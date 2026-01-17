"use client";

import { registerAction } from "@/src/actions/register/register-action";
import { ButtonAuthForm } from "@/src/components/ButtonAuthForm";
import { AuthContainerForm } from "@/src/components/ContainerAuthForm";
import { InputAuthForm } from "@/src/components/InputAuthForm";
import { initialStateRegister } from "@/src/types/register-types";
import { LockKeyholeIcon, MailIcon, UserRoundPlusIcon } from "lucide-react";
import { useActionState, useEffect } from "react";
import { toast } from "react-toastify";

export default function RegisterPage() {
  const [state, action, isPending] = useActionState(
    registerAction,
    initialStateRegister
  );

  useEffect(() => {
    toast.dismiss();

    if (state.success) {
      toast.success(state.message);
    } else if (state.errors && Object.values(state.errors).length > 0) {
      Object.values(state.errors).forEach((errors) => {
        errors.forEach((message) => toast.error(message));
      });
    }
  }, [state]);

  return (
    <AuthContainerForm title="Create Account">
      <form action={action} className="flex flex-col gap-4">
        <InputAuthForm
          Icon={UserRoundPlusIcon}
          id="username"
          type="text"
          name="username"
          required
          placeholder="Name"
          defaultValue={state.state?.username ?? ""}
          disabled={isPending}
        />
        <InputAuthForm
          Icon={MailIcon}
          type="email"
          id="email"
          name="email"
          required
          placeholder="Email"
          defaultValue={state.state?.email ?? ""}
          disabled={isPending}
        />
        <InputAuthForm
          Icon={LockKeyholeIcon}
          id="password"
          type="password"
          name="password"
          required
          placeholder="Password"
        />
        <div>
          <ButtonAuthForm name="Register" isPending={isPending} />
        </div>
      </form>
    </AuthContainerForm>
  );
}
