import { create } from "zustand";

export type CreateModalType =
  | "createAccount"
  | "createCategory"
  | "createExpense"
  | "listCategory"
  | "listAccount"
  | "listExpense"
  | "listUser"
  | null;

type Store = {
  modal: CreateModalType;
  openModal: (type: CreateModalType) => void;
  closeModal: () => void;
};

export const useModalStore = create<Store>((set) => ({
  modal: null,
  openModal: (type) => set({ modal: type }),
  closeModal: () => set({ modal: null }),
}));
