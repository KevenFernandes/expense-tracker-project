import { ModalContainer } from "../ModalContainer";
import { FormCategory } from "../FormCategory";

export function CreateCategory() {
  return (
    <ModalContainer>
      <FormCategory mode="create" />
    </ModalContainer>
  );
}
