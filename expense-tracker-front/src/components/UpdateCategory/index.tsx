import { CategoryInterface } from "@/src/types/category-type";
import { FormCategory } from "../FormCategory";
import { ModalContainer } from "../ModalContainer";

type UpdateCategoryProps = {
  category: CategoryInterface;
};

export function UpdateCategory({ category }: UpdateCategoryProps) {
  return (
    <ModalContainer>
      <FormCategory stateCategory={category} mode="update" />
    </ModalContainer>
  );
}
