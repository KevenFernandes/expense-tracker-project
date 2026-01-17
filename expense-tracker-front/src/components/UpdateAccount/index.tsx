import { AccountInterface } from "@/src/types/account-type";
import { FormAccount } from "../FormAccount";
import { ModalContainer } from "../ModalContainer";

type UpdateAccountProps = {
  state: AccountInterface;
};

export function UpdateAccount({ state }: UpdateAccountProps) {
  return (
    <ModalContainer>
      <FormAccount accountState={state} mode="update" />
    </ModalContainer>
  );
}
