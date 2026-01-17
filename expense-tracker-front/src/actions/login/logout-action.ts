"use server";
import { deleteSession } from "@/src/lib/session";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function logoutAction() {
  try {
    await deleteSession();

    revalidatePath("/");
  } catch (error) {
    console.error(error);
  }
  redirect("/");
}
