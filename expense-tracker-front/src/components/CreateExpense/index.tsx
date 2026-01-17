"use client";

import { FormExpense } from "../FormExpense";
import { ModalContainer } from "../ModalContainer";

export function CreateExpense() {
  return (
    <ModalContainer>
      <FormExpense mode="create" />
    </ModalContainer>
  );
}
