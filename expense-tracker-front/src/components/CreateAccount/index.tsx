"use client";

import { ModalContainer } from "../ModalContainer";
import { FormAccount } from "../FormAccount";

export function CreateAccount() {
  return (
    <ModalContainer>
      <FormAccount mode="create" />
    </ModalContainer>
  );
}
