import { ModalContainer } from "../ModalContainer";
import { useState } from "react";
import { FormExpense } from "../FormExpense";
import { ButtonCancelEdit } from "../ButtonCancelEdit";
import { ListTitle } from "../ListTitle";
import { ListItem } from "../ListItem";
import { useExpense } from "@/src/hooks/useAppData";
import { deleteExpenseById } from "@/src/api/expense";
import { useModalEditStore } from "@/src/store/useModalEditStore";
import { toast } from "react-toastify";

export function ListExpense() {
  const [selectedExpenseId, setSelectExpenseId] = useState<string>();

  const { expenses, refreshExpense, isLoading, errors } = useExpense();

  const { modal } = useModalEditStore();

  const handleDeleteExpense = async (id: string) => {
    try {
      const deletedExpense = await deleteExpenseById(id);
      refreshExpense();
      toast.success(`${deletedExpense.description} deleted successfully.`);
    } catch (error) {
      if (error instanceof Error) {
        toast.error(error.message);
      }
      console.error(error);
    }
  };

  // Form espera uma tipagem diferente
  // TODO: mudar depois
  const expenseFiltred = expenses.map((exp) => {
    return {
      _id: exp._id,
      description: exp.description,
      account: exp.account ? exp.account._id : "",
      category: exp.category ? exp.category._id : "",
      value: exp.value,
      limitDate: exp.limitDate,
      status: exp.status,
    };
  });

  return (
    <ModalContainer>
      <ListTitle title="Edit Expense" />

      <div className="flex flex-col gap-2">
        {isLoading && (
          <p className="text-blue-400 text-lg">loading expenses...</p>
        )}

        {expenses.length > 0 ? (
          expenses.map((exp) => {
            const strValue = `R$ ${exp.value}`;
            return (
              <ListItem
                key={exp._id}
                id={exp._id}
                name={exp.description}
                increment={strValue}
                setItem={setSelectExpenseId}
                modal="editExpense"
                handleDelete={handleDeleteExpense}
              />
            );
          })
        ) : (
          <p className="text-blue-400 text-lg text-center border p-2 border-blue-400 rounded-md">
            {errors ? <>{errors}</> : <>Empty expenses</>}
          </p>
        )}
      </div>
      {modal === "editExpense" && (
        <div className="border border-blue-300 rounded-lg p-4 mt-2">
          <FormExpense
            key={selectedExpenseId}
            expenseState={expenseFiltred.find(
              (exp) => exp._id === selectedExpenseId
            )}
            mode="update"
          />
        </div>
      )}

      <ButtonCancelEdit label="close edit expense" />
    </ModalContainer>
  );
}
