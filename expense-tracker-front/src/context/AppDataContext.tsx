import { createContext, useCallback, useEffect, useState } from "react";
import { AccountInterface } from "../types/account-type";
import { CategoryInterface } from "../types/category-type";
import { ExpensePopulateInterface } from "../types/expense-type";
import { getAccounts } from "../api/account";
import { getCategorys } from "../api/category";
import { getExpenses } from "../api/expense";
import { getInfoUser } from "../api/user";
import { initialUserInfo, UserInfoInterface } from "../types/user-type";

interface IDataContext {
  accounts: AccountInterface[];
  categorys: CategoryInterface[];
  expenses: ExpensePopulateInterface[];
  userInfo: UserInfoInterface;
  isLoading: Record<string, boolean>;
  errors: Record<string, string | null>;
  refreshAccount: () => void;
  refreshCategory: () => void;
  refreshExpense: () => void;
  refreshUserInfo: () => void;
}
export const AppDataContext = createContext<IDataContext | undefined>(
  undefined
);

type AppDataProviderProps = {
  children: React.ReactNode;
};

export function AppDataProvider({ children }: AppDataProviderProps) {
  const [accounts, setAccounts] = useState<AccountInterface[]>([]);
  const [categorys, setCategorys] = useState<CategoryInterface[]>([]);
  const [expenses, setExpenses] = useState<ExpensePopulateInterface[]>([]);
  const [userInfo, setUserInfo] = useState<UserInfoInterface>(initialUserInfo);

  const [isLoading, setLoading] = useState<Record<string, boolean>>({
    accounts: true,
    categorys: true,
    expenses: true,
    userInfo: true,
  });

  const [errors, setErrors] = useState<Record<string, string | null>>({
    accounts: null,
    categorys: null,
    expenses: null,
    userInfo: null,
  });

  const fetchAccounts = useCallback(async () => {
    setLoading((prev) => ({ ...prev, accounts: true }));

    try {
      const result = await getAccounts();

      setAccounts(result);
    } catch (error: unknown) {
      if (error instanceof Error) {
        setErrors((prev) => ({ ...prev, accounts: error.message }));
      }
      console.error("Unknown error", error);
    } finally {
      setLoading((prev) => ({ ...prev, accounts: false }));
    }
  }, []);

  const fetchCategory = useCallback(async () => {
    setLoading((prev) => ({ ...prev, category: true }));

    try {
      const result = await getCategorys();

      setCategorys(result);
    } catch (error: unknown) {
      if (error instanceof Error) {
        setErrors((prev) => ({ ...prev, categorys: error.message }));
      }
      console.error("Unknown error", error);
    } finally {
      setLoading((prev) => ({ ...prev, categorys: false }));
    }
  }, []);

  const fetchExpenses = useCallback(async () => {
    setLoading((prev) => ({ ...prev, expenses: true }));

    try {
      const result = await getExpenses();

      setExpenses(result);
    } catch (error: unknown) {
      if (error instanceof Error) {
        setErrors((prev) => ({ ...prev, expenses: error.message }));
      }

      console.error("Unknown error", error);
    } finally {
      setLoading((prev) => ({ ...prev, expenses: false }));
    }
  }, []);

  const fetchUserInfo = useCallback(async () => {
    setLoading((prev) => ({ ...prev, userInfo: false }));

    try {
      const result = await getInfoUser();
      setUserInfo(result);
    } catch (error: unknown) {
      if (error instanceof Error) {
        setErrors((prev) => ({ ...prev, userInfo: error.message }));
      }
      console.error("Unknown error", error);
    } finally {
      setLoading((prev) => ({ ...prev, userInfo: false }));
    }
  }, []);

  function refreshAccount() {
    fetchAccounts();
  }

  function refreshCategory() {
    fetchCategory();
  }

  function refreshExpense() {
    fetchExpenses();
  }

  function refreshUserInfo() {
    fetchUserInfo();
  }

  useEffect(() => {
    fetchAccounts();
    fetchCategory();
    fetchExpenses();
    fetchUserInfo();
  }, [fetchAccounts, fetchCategory, fetchExpenses, fetchUserInfo]);

  return (
    <AppDataContext.Provider
      value={{
        accounts,
        categorys,
        expenses,
        userInfo,
        refreshAccount,
        refreshCategory,
        refreshExpense,
        refreshUserInfo,
        isLoading,
        errors,
      }}
    >
      {children}
    </AppDataContext.Provider>
  );
}
