import { getSession } from '../lib/session';
import {
  ExpenseInterface,
  ExpensePopulateInterface,
} from '../types/expense-type';

const API_URL = process.env.NEXT_PUBLIC_API_URL;
const BASE_URL = `${API_URL}/expense`;

export const getExpenses = async (): Promise<ExpensePopulateInterface[]> => {
  const token = await getSession();
  const response = await fetch(`${BASE_URL}/user`, {
    method: 'GET',
    headers: { Authorization: `Bearer ${token}` },
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || 'Unknown error getting expense.');
  }

  return result;
};

export const createExpense = async (
  data: Omit<ExpenseInterface, '_id'>,
): Promise<ExpenseInterface> => {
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
    throw new Error(result.message || 'Unknown error creating expense.');
  }

  return result;
};

export const updateExpense = async ({
  _id,
  data,
}: {
  _id: string;
  data: Omit<ExpenseInterface, '_id'>;
}): Promise<ExpenseInterface> => {
  const token = await getSession();

  const response = await fetch(`${BASE_URL}/${_id}`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || 'Unknown error creating expense.');
  }

  return result;
};

export const deleteExpenseById = async (id: string) => {
  const token = await getSession();

  const response = await fetch(`${BASE_URL}/${id}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${token}` },
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || 'Unknown error deleting expense.');
  }

  return result;
};
