import Link from "next/link";
import { HomeNavigation } from "../components/HomeNavigation";
import { HomeContainer } from "../components/HomeContainer";

export default function Home() {
  return (
    <div className="min-h-screen font-sans">
      <main className="min-h-screen w-full max-w-5xl flex flex-col m-auto">
        <HomeNavigation />
        <HomeContainer>
          <div className="bg-blue-100 py-10 rounded-2xl flex flex-col gap-10">
            <div className="text-center">
              <h2 className="font-semibold text-zinc-500">WELCOME</h2>
              <h1 className="text-4xl font-semibold text-zinc-700">
                Expense Tracker
              </h1>
            </div>
            <div className="px-8">
              <p className="text-sm text-zinc-500 text-center [&_a]:text-blue-600">
                <Link href={"/register"}>Sign up</Link> to enter or{" "}
                <Link href={"/login"}>log in</Link> if you already have an
                account
              </p>
            </div>
          </div>
        </HomeContainer>
      </main>
    </div>
  );
}
