import { ModalContainer } from "../ModalContainer";
import { FormAccount } from "../FormAccount";
import { useState } from "react";
import { ButtonCancelEdit } from "../ButtonCancelEdit";
import { ListTitle } from "../ListTitle";
import { ListItem } from "../ListItem";
import { useAccounts } from "@/src/hooks/useAppData";
import { deleteAccountById } from "@/src/api/account";
import { useModalEditStore } from "@/src/store/useModalEditStore";
import { toast } from "react-toastify";

export function ListAccounts() {
  const [selectedAccountId, setSelectAccountId] = useState<string>();

  const { modal } = useModalEditStore();

  const { accounts, isLoading, errors, refreshAccount } = useAccounts();

  const handleDeleteAccount = async (id: string) => {
    toast.dismiss();
    try {
      const fetchDelete = await deleteAccountById(id);
      refreshAccount();
      toast.success(`${fetchDelete.name} deleted successfully`);
    } catch (error) {
      if (error instanceof Error) {
        toast.error(`Error deleting: ${error.message}`);
      }
    }
  };

  return (
    <ModalContainer>
      <ListTitle title="Edit Account" />

      <div className="flex flex-col gap-2">
        {isLoading && (
          <p className="text-blue-400 text-lg">loading accounts...</p>
        )}

        {accounts.length > 0 ? (
          accounts.map((acc) => {
            return (
              <ListItem
                key={acc._id}
                id={acc._id}
                name={acc.name}
                increment={acc.type}
                setItem={setSelectAccountId}
                modal="editAccount"
                handleDelete={handleDeleteAccount}
              />
            );
          })
        ) : (
          <p className="text-blue-400 text-lg text-center border p-2 border-blue-400 rounded-md">
            {errors ? <>{errors}</> : <>Empty accounts</>}
          </p>
        )}
      </div>
      {modal === "editAccount" && (
        <div className="border border-blue-300 rounded-lg p-4 mt-2">
          <FormAccount
            key={selectedAccountId}
            accountState={accounts.find((acc) => acc._id === selectedAccountId)}
            mode="update"
          />
        </div>
      )}
      <ButtonCancelEdit label="close edit accounts" />
    </ModalContainer>
  );
}
