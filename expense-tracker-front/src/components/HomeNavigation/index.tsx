import Link from "next/link";
import Image from "next/image";

export function HomeNavigation() {
  return (
    <header className="">
      <nav className="p-2 flex gap-2 w-full">
        <Link href={"/"}>
          <div className="bg-blue-200 w-20 h-20 flex items-center justify-center rounded-2xl">
            <Image
              src={"globe.svg"}
              alt="imagem temporaria"
              width={60}
              height={60}
            />
          </div>
        </Link>

        <div className="bg-blue-200 flex-1 rounded-2xl flex items-center justify-end gap-2 p-2">
          <Link
            href={"/register"}
            className="bg-blue-100 h-full flex items-center justify-center w-26 rounded-2xl text-zinc-600 font-semibold hover:bg-gray-200 transition-all"
          >
            Register
          </Link>
          <Link
            href={"/login"}
            className="bg-blue-100 h-full flex items-center justify-center w-26 rounded-2xl text-zinc-600 font-semibold hover:bg-gray-200 transition-all"
          >
            Login
          </Link>
        </div>
      </nav>
    </header>
  );
}
