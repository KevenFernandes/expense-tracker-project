type TableItemExpenseProps = {
  description: string;
  value: number;
  account: string | null;
  status: "pending" | "completed" | "cancelled";
  category: string | null;
  date: string;
};

export function TableItemExpense({
  description,
  value,
  account,
  status,
  category,
  date,
}: TableItemExpenseProps) {
  return (
    <tr className="border-b border-zinc-300 text-sm font-semibold text-zinc-700">
      <td className="py-2">
        <p>{description}</p>
      </td>
      <td className="py-2">
        <p>
          <span>R$ </span>
          {value}
        </p>
      </td>
      <td className="py-2">
        <p>{account}</p>
      </td>
      <td className="py-2">
        <p>{status}</p>
      </td>
      <td className="py-2">
        <p>{category}</p>
      </td>
      <td className="py-2">
        <p>{date}</p>
      </td>
    </tr>
  );
}
