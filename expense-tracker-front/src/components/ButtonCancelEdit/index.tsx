import { useModalEditStore } from "@/src/store/useModalEditStore";
import { useModalStore } from "@/src/store/useModalStore";

type ButtonCancelEditProps = {
  label: string;
};

export function ButtonCancelEdit({ label }: ButtonCancelEditProps) {
  const { closeModal } = useModalStore();
  const { closeModalEdit } = useModalEditStore();
  return (
    <div className="mt-2 flex justify-end">
      <button
        onClick={() => {
          closeModal();
          closeModalEdit();
        }}
        className="px-2 py-1 border-2 border-blue-300 rounded-sm cursor-pointer text-blue-400 font-semibold hover:bg-blue-300 transition-all hover:text-blue-50"
      >
        {label}
      </button>
    </div>
  );
}
