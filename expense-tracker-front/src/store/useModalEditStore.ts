import { create } from "zustand";

export type ModalEditStore =
  | "editAccount"
  | "editExpense"
  | "editCategory"
  | "editInfoUser"
  | "editPasswordUser"
  | "deleteUser";

type Store = {
  modal: ModalEditStore | null;
  openModalEdit: (type: ModalEditStore) => void;
  closeModalEdit: () => void;
};

export const useModalEditStore = create<Store>((set) => ({
  modal: null,
  openModalEdit: (type) => set({ modal: type }),
  closeModalEdit: () => set({ modal: null }),
}));
