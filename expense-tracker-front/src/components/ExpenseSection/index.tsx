import { useModalStore } from "@/src/store/useModalStore";
import { SectionTitle } from "../SectionTitle";
import { TableItemExpense } from "../TableItemExpense";
import { useExpense } from "@/src/hooks/useAppData";
import { formatDate } from "@/src/utils/formatDate";

export function ExpenseSection() {
  const { openModal } = useModalStore();
  const { expenses, isLoading, errors } = useExpense();

  return (
    <section>
      <SectionTitle title="Expenses" />
      <div className="w-full h-full overflow-auto">
        <table className="w-full table-auto text-center min-w-max">
          <thead className="border-b border-zinc-300">
            <tr className="text-zinc-400 text-sm">
              <th className="py-1">
                <p>Description</p>
              </th>
              <th className="py-1">
                <p>Value</p>
              </th>
              <th className="py-1">
                <p>Account</p>
              </th>
              <th className="py-1">
                <p>Status</p>
              </th>
              <th className="py-1">
                <p>Category</p>
              </th>
              <th className="py-1">
                <p>Date</p>
              </th>
            </tr>
          </thead>
          <tbody>
            {expenses.length > 0 ? (
              expenses.map((exp) => {
                return (
                  <TableItemExpense
                    key={exp._id}
                    description={exp.description}
                    value={exp.value}
                    account={exp.account ? exp.account.name : ""}
                    status={exp.status}
                    category={exp.category ? exp.category.name : ""}
                    date={formatDate(exp.limitDate)}
                  />
                );
              })
            ) : (
              <tr className="border-b border-zinc-300 text-sm font-semibold text-zinc-700">
                <td className="py-2">
                  <p>
                    {errors && <>{errors}</>}
                    {isLoading && <>loading expenses...</>}
                    {!errors && !isLoading && <>Create Expenses</>}
                  </p>
                </td>
              </tr>
            )}
          </tbody>
          <tfoot>
            <tr className="border-b border-zinc-300 text-sm">
              <td className="py-2">
                <button
                  onClick={() => openModal("createExpense")}
                  className="font-semibold text-zinc-400 cursor-pointer w-full"
                >
                  new +
                </button>
              </td>
            </tr>
          </tfoot>
        </table>
      </div>
    </section>
  );
}
