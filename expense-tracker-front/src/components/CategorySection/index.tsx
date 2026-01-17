import { PlusIcon } from "lucide-react";
import { SectionTitle } from "../SectionTitle";
import { useModalStore } from "@/src/store/useModalStore";
import { CardSection } from "../CardSection";
import { useCategory, useExpense } from "@/src/hooks/useAppData";
import { colorsStyleMap, iconsMap } from "@/src/shared/constants";

export function CategorySection() {
  const { openModal } = useModalStore();

  const { categorys, isLoading, errors } = useCategory();
  const { expenses } = useExpense();

  return (
    <section>
      <SectionTitle title="Category" />

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
        {categorys.length > 0 ? (
          categorys.map((cat) => {
            const expValue = expenses.filter((exp) => {
              if (exp.category) {
                return exp.category._id === cat._id;
              }
            });

            const value = expValue.reduce((acum, curr) => acum + curr.value, 0);

            return (
              <CardSection
                key={cat._id}
                name={cat.name}
                value={value}
                increment={iconsMap[cat.icon]}
                type={"category"}
                color={colorsStyleMap[cat.color]}
              />
            );
          })
        ) : (
          <div className="border border-zinc-300 p-2 rounded-sm shadow flex flex-col gap-2 bg-zinc-200">
            <div className="flex items-center justify-center">
              <p className="text-center text-lg text-blue-400 ">
                {errors && <>{errors}</>}
                {isLoading && <>loading caterogies...</>}
                {!errors && !isLoading && <>Create Categories</>}
              </p>
            </div>
          </div>
        )}

        <button
          onClick={() => openModal("createCategory")}
          className="border border-zinc-300 p-2 rounded-sm shadow flex cursor-pointer items-center justify-center text-zinc-400"
          disabled={isLoading && !errors}
        >
          <span className="flex items-center text-sm gap-1">
            <PlusIcon size={14} /> New
          </span>
        </button>
      </div>
    </section>
  );
}
