import { getSession } from "../lib/session";
import { UserInfoInterface } from "../types/user-type";

const BASE_URL = "http://localhost:3001/user";

export const getInfoUser = async () => {
  const token = await getSession();

  const response = await fetch(`${BASE_URL}`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Unknown error getting user.");
  }

  return result;
};

export const updateInfoUser = async (
  user: UserInfoInterface
): Promise<UserInfoInterface> => {
  const token = await getSession();

  const response = await fetch(`${BASE_URL}/update`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(user),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.mesage || "Unknown erro updating info user");
  }

  return result;
};
