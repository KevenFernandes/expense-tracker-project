import { useState } from "react";
import { ModalContainer } from "../ModalContainer";
import { FormCategory } from "../FormCategory";
import { ButtonCancelEdit } from "../ButtonCancelEdit";
import { iconsMap } from "@/src/shared/constants";
import { ListTitle } from "../ListTitle";
import { ListItem } from "../ListItem";
import { useCategory } from "@/src/hooks/useAppData";
import { deleteCategoryById } from "@/src/api/category";
import { useModalEditStore } from "@/src/store/useModalEditStore";
import { toast } from "react-toastify";

export function ListCategory() {
  const [selectedCategory, setSelectedCategory] = useState<string>();
  const { modal } = useModalEditStore();

  const { categorys, isLoading, errors, refreshCategory } = useCategory();

  const handleDeleteCategory = async (id: string) => {
    try {
      const fetchDeleteCategory = await deleteCategoryById(id);
      refreshCategory();
      toast.success(`${fetchDeleteCategory.name} deleted successfully`);
    } catch (error) {
      if (error instanceof Error) {
        toast.error(error.message);
      }
      console.error("Unknown error");
    }
  };

  return (
    <ModalContainer>
      <ListTitle title="Edit Category" />

      <div className="flex flex-col gap-2">
        {isLoading && (
          <p className="text-blue-400 text-lg">loading categories...</p>
        )}

        {categorys.length > 0 ? (
          categorys.map((cat) => {
            const iconSelected = iconsMap[cat.icon as keyof typeof iconsMap];

            return (
              <ListItem
                key={cat._id}
                Icon={iconSelected}
                id={cat._id}
                modal="editCategory"
                name={cat.name}
                setItem={setSelectedCategory}
                handleDelete={handleDeleteCategory}
              />
            );
          })
        ) : (
          <p className="text-blue-400 text-lg text-center border p-2 border-blue-400 rounded-md">
            {errors ? <>{errors}</> : <>Empty categories</>}
          </p>
        )}
      </div>

      {modal === "editCategory" && (
        <div className="border border-blue-300 rounded-lg p-4 mt-2">
          <FormCategory
            key={selectedCategory}
            stateCategory={categorys.find(
              (categ) => categ._id === selectedCategory
            )}
            mode="update"
          />
        </div>
      )}
      <ButtonCancelEdit label="close edit categorys" />
    </ModalContainer>
  );
}
