import { useState } from "react";
import { ListTitle } from "../ListTitle";
import { ModalContainer } from "../ModalContainer";
import { EditIcon, TrashIcon } from "lucide-react";
import { useModalEditStore } from "@/src/store/useModalEditStore";
import { ButtonCancelEdit } from "../ButtonCancelEdit";
import { FormInfoUser } from "../FormInfoUser";
import { FormUpdatePassword } from "../FormUpdatePassword";
import { FormDelete } from "../FormDelete";

export type UserType = {
  username: string;
  email: string;
};

export function ListUser() {
  const [openDeleteModal, setOpenDeleteModal] = useState<boolean>(false);

  const { modal, openModalEdit } = useModalEditStore();

  return (
    <ModalContainer>
      <ListTitle title="User" />
      <div className="flex flex-col gap-2">
        <div className="flex justify-between bg-blue-200 items-center p-2 rounded-sm relative">
          <p className="font-sans font-semibold text-zinc-800">
            Username e Email
          </p>
          <button
            type="button"
            className="cursor-pointer"
            onClick={() => openModalEdit("editInfoUser")}
          >
            <EditIcon size={20} />
          </button>
        </div>

        <div className="flex justify-between bg-blue-200 items-center p-2 rounded-sm relative">
          <p className="font-sans font-semibold text-zinc-800">Password</p>
          <button
            type="button"
            className="cursor-pointer"
            onClick={() => openModalEdit("editPasswordUser")}
          >
            <EditIcon size={20} />
          </button>
        </div>

        <div className="flex justify-between bg-blue-200 items-center p-2 rounded-sm relative">
          <p className="font-sans font-semibold text-zinc-800">Delete User</p>
          <button
            className="cursor-pointer"
            type="button"
            onClick={() => setOpenDeleteModal((prev) => !prev)}
          >
            <TrashIcon size={20} />
          </button>
          {openDeleteModal && (
            <FormDelete setOpenDeleteModal={setOpenDeleteModal} />
          )}
        </div>
      </div>
      {modal === "editInfoUser" && (
        <div className="border border-blue-300 rounded-lg p-4 mt-2">
          <FormInfoUser />
        </div>
      )}
      {modal === "editPasswordUser" && (
        <div className="border border-blue-300 rounded-lg p-4 mt-2">
          <FormUpdatePassword />
        </div>
      )}
      <ButtonCancelEdit label="close edit user" />
    </ModalContainer>
  );
}
