import {
  ModalEditStore,
  useModalEditStore,
} from "@/src/store/useModalEditStore";
import { EditIcon, LucideProps, TrashIcon } from "lucide-react";
import { useState } from "react";

type ListItemProps = {
  Icon?: React.ForwardRefExoticComponent<
    Omit<LucideProps, "ref"> & React.RefAttributes<SVGSVGElement>
  >;
  id: string;
  name: string;
  setItem: (id: string) => void;
  modal: ModalEditStore;
  increment?: string;
  handleDelete: (id: string) => Promise<void>;
};

export function ListItem({
  Icon,
  setItem,
  id,
  name,
  increment,
  handleDelete,
  modal,
}: ListItemProps) {
  const [openDeleteModal, setDeleteModal] = useState<boolean>(false);
  const { openModalEdit } = useModalEditStore();

  return (
    <div className="flex justify-between bg-blue-200 items-center p-2 rounded-sm relative">
      <div className="flex items-center gap-4">
        {Icon && (
          <span>
            <Icon size={20} />
          </span>
        )}
        <p className="font-sans font-semibold text-zinc-800">{name}</p>
        {increment && (
          <span className="text-xs font-semibold text-zinc-500">
            {increment}
          </span>
        )}
      </div>
      <div className="flex items-center gap-2">
        <button
          className="cursor-pointer"
          type="button"
          onClick={() => setDeleteModal((prev) => !prev)}
        >
          <TrashIcon size={20} />
        </button>
        <button
          type="button"
          className="cursor-pointer"
          onClick={() => {
            setItem(id);
            openModalEdit(modal);
          }}
        >
          <EditIcon size={20} />
        </button>
      </div>
      {openDeleteModal && (
        <div className="absolute top-0 left-0 bg-blue-400 w-full min-h-full flex items-center justify-between px-2 rounded-sm">
          <p>Are you sure?</p>
          <div className="flex items-center gap-2">
            <button
              className="bg-green-600 py-1 px-2 rounded-sm cursor-pointer hover:bg-green-500 transition-all"
              onClick={() => setDeleteModal(false)}
            >
              no
            </button>
            <button
              className="bg-red-500 py-1 px-2 rounded-sm cursor-pointer hover:bg-red-400 transition-all"
              onClick={() => handleDelete(id)}
            >
              yes
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
