export const formatDate = (dateISO: string): string => {
  if (!dateISO) {
    return "";
  }

  const date = new Date(dateISO);
  const dateFormated = date.toISOString().split("T")[0];

  return dateFormated;
};
