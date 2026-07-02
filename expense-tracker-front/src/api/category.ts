import { getSession } from '../lib/session';
import { CategoryInterface } from '../types/category-type';

const API_URL = process.env.NEXT_PUBLIC_API_URL;
const BASE_URL = `${API_URL}/category`;

export const getCategorys = async (): Promise<CategoryInterface[]> => {
  const token = await getSession();

  const response = await fetch(`${BASE_URL}/user`, {
    method: 'GET',
    headers: { Authorization: `Bearer ${token}` },
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message ?? 'Unknown error getting category.');
  }

  return result;
};

export const createCategory = async (
  data: Omit<CategoryInterface, '_id'>,
): Promise<CategoryInterface> => {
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
    throw new Error(result.message ?? 'Unknown error creating category.');
  }

  return result;
};

export const updateCategory = async ({
  _id,
  data,
}: {
  _id: string;
  data: Omit<CategoryInterface, '_id'>;
}): Promise<CategoryInterface> => {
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
    throw new Error(result.message ?? 'Unknown error updating the category.');
  }

  return result;
};

export const deleteCategoryById = async (id: string) => {
  const token = await getSession();

  const response = await fetch(`${BASE_URL}/${id}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${token}` },
  });

  const result = await response.json();

  if (!response.ok) {
    const err = result.message;

    throw new Error(err || 'Unknown error deleting category.');
  }

  return result;
};
