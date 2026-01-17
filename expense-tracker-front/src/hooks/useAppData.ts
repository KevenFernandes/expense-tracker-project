import { useContext } from "react";
import { AppDataContext } from "../context/AppDataContext";

export function useAppData() {
  const context = useContext(AppDataContext);

  if (context === undefined) {
    throw new Error("useAppData must be used within AppDataProvider");
  }

  return context;
}

export function useAccounts() {
  const { accounts, isLoading, errors, refreshAccount } = useAppData();

  return {
    accounts,
    isLoading: isLoading.accounts,
    errors: errors.accounts,
    refreshAccount,
  };
}

export function useCategory() {
  const { categorys, isLoading, errors, refreshCategory } = useAppData();

  return {
    categorys,
    isLoading: isLoading.categorys,
    errors: errors.categorys,
    refreshCategory,
  };
}

export function useExpense() {
  const { expenses, refreshExpense, isLoading, errors } = useAppData();

  return {
    expenses,
    isLoading: isLoading.expenses,
    errors: errors.expenses,
    refreshExpense,
  };
}

export function useUserInfo() {
  const { userInfo, refreshUserInfo, isLoading, errors } = useAppData();

  return {
    userInfo,
    isLoading: isLoading.userInfo,
    errors: errors.userInfo,
    refreshUserInfo,
  };
}
