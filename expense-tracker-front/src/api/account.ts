import { getSession } from '../lib/session';
import { AccountInterface } from '../types/account-type';

const API_URL = process.env.NEXT_PUBLIC_API_URL;
const BASE_URL = `${API_URL}/account`;

export const getAccounts = async (): Promise<AccountInterface[]> => {
  const token = await getSession();

  const response = await fetch(`${BASE_URL}/user`, {
    method: 'GET',
    headers: { Authorization: `Bearer ${token}` },
  });

  const results = await response.json();

  if (!response.ok) {
    throw new Error(results.message || 'Unknown error getting accounts.');
  }

  return results;
};

export const createAccount = async (
  data: Omit<AccountInterface, '_id'>,
): Promise<AccountInterface> => {
  const token = await getSession();

  const response = await fetch(`${BASE_URL}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || 'Unknown error creating account.');
  }

  return result;
};

export const updateAccount = async (
  data: Omit<AccountInterface, '_id'>,
): Promise<AccountInterface> => {
  const token = await getSession();
  const response = await fetch(`${BASE_URL}`, {
    method: 'PATCH',
    headers: {
      'Content-type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || 'Unknown error creating account.');
  }

  return result;
};

export const deleteAccountById = async (id: string) => {
  const token = await getSession();

  const response = await fetch(`${BASE_URL}/${id}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${token}` },
  });

  const result = await response.json();

  if (!response.ok) {
    const err = result.message;

    throw new Error(err || 'Unknown error deleting account.');
  }

  return result;
};
