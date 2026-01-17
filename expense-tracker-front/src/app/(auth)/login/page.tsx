"use client";
import { loginAction } from "@/src/actions/login/login-action";
import { ButtonAuthForm } from "@/src/components/ButtonAuthForm";
import { AuthContainerForm } from "@/src/components/ContainerAuthForm";
import { InputAuthForm } from "@/src/components/InputAuthForm";
import { initialStateLoginForm } from "@/src/types/login-types";
import { LockKeyholeIcon, MailIcon } from "lucide-react";
import { useActionState, useEffect } from "react";
import { toast } from "react-toastify";

export default function LoginPage() {
  const [state, action, pending] = useActionState(
    loginAction,
    initialStateLoginForm
  );

  useEffect(() => {
    if (!state.success) {
      if (state.errors && Object.values(state.errors).length > 0) {
        Object.values(state.errors).forEach((errors) => {
          errors.forEach((mesage) => toast.error(mesage));
        });
      } else if (state.message) {
        toast.info(state.message);
      }
    }
  }, [state]);

  return (
    <AuthContainerForm title="Sign In Account">
      <form action={action} className="flex flex-col gap-4">
        <InputAuthForm
          Icon={MailIcon}
          type="email"
          id="email"
          name="email"
          placeholder="Email"
          defaultValue={state.state.email ?? ""}
          disabled={pending}
        />
        <InputAuthForm
          Icon={LockKeyholeIcon}
          id="password"
          type="password"
          name="password"
          placeholder="Password"
          disabled={pending}
        />
        <div>
          <ButtonAuthForm name="Sign in" isPending={pending} />
        </div>
      </form>
    </AuthContainerForm>
  );
}
