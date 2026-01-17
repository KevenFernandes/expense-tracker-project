"use client";

import { logoutAction } from "@/src/actions/login/logout-action";
import { AccountSection } from "@/src/components/AccountSection";
import { CategorySection } from "@/src/components/CategorySection";
import { Container } from "@/src/components/Container";
import { CreateAccount } from "@/src/components/CreateAccount";
import { CreateCategory } from "@/src/components/CreateCategory";
import { CreateExpense } from "@/src/components/CreateExpense";
import { ExpenseSection } from "@/src/components/ExpenseSection";
import { ListAccounts } from "@/src/components/ListAccounts";
import { ListCategory } from "@/src/components/ListCategory";
import { ListExpense } from "@/src/components/ListExpense";
import { ListUser } from "@/src/components/ListUser";
import { ManagerSection } from "@/src/components/ManagerSection";
import { AppDataProvider } from "@/src/context/AppDataContext";
import { useModalStore } from "@/src/store/useModalStore";

import Image from "next/image";

export default function DashboardPage() {
  const { modal } = useModalStore();

  return (
    <AppDataProvider>
      <div className="relative">
        <Container>
          <div className="flex flex-col gap-8">
            <header>
              <div className="flex flex-col mt-4">
                <div className="bg-blue-200 max-w-30 h-30 flex items-center justify-center rounded-2xl">
                  <Image
                    src={"globe.svg"}
                    alt="imagem temporaria"
                    width={100}
                    height={100}
                  />
                </div>
                <div className="my-4 w-full flex items-center justify-between">
                  <div className="text-2xl font-bold font-sans">
                    Expense Tracker
                  </div>
                  <div>
                    <button
                      onClick={() => logoutAction()}
                      className="underline text-blue-600 font-semibold cursor-pointer"
                    >
                      sair
                    </button>
                  </div>
                </div>
              </div>
            </header>
            <ManagerSection />
            <AccountSection />
            <ExpenseSection />
            <CategorySection />
          </div>
        </Container>
        {modal === "createAccount" && <CreateAccount />}
        {modal === "createCategory" && <CreateCategory />}
        {modal === "createExpense" && <CreateExpense />}
        {modal === "listAccount" && <ListAccounts />}
        {modal === "listCategory" && <ListCategory />}
        {modal === "listExpense" && <ListExpense />}
        {modal === "listUser" && <ListUser />}
      </div>
    </AppDataProvider>
  );
}
