import { CreateModalType, useModalStore } from "@/src/store/useModalStore";
import clsx from "clsx";

type ManagerListItemProps = {
  modalName: CreateModalType;
  name: string;
  color: string;
};

export function ManagerListItem({
  modalName,
  name,
  color,
}: ManagerListItemProps) {
  const { openModal } = useModalStore();

  return (
    <li
      className={clsx(
        color,
        "flex w-full",
        "justify-center rounded-md",
        "shadow-md border border-zinc-300"
      )}
    >
      <button
        onClick={() => openModal(modalName)}
        className="flex w-full items-center justify-center text-sm md:text-base cursor-pointer"
      >
        {name}
      </button>
    </li>
  );
}
