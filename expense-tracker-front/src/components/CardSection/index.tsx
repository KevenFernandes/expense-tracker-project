import clsx from "clsx";
import { LucideIcon } from "lucide-react";

type AccountCardProps = {
  name: string;
  increment: string | LucideIcon;
  value: number;
  type: "category" | "account";
  color?: string;
};

export function CardSection({
  name,
  increment,
  value,
  type,
  color,
}: AccountCardProps) {
  const Icon = typeof increment !== "string" ? increment : null;

  return (
    <div className="border border-zinc-300 p-2 rounded-sm shadow flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <h2 className="font-semibold text-zinc-700">{name}</h2>
        <span
          className={clsx(
            color,
            "text-xs font-bold text-blue-500",
            "border border-blue-200 px-2 py-1 rounded-sm"
          )}
        >
          {Icon ? <Icon /> : <>{increment}</>}
        </span>
      </div>
      <div className="flex flex-col gap-1 justify-between flex-1">
        <span className="text-zinc-400 font-semibold text-xs">
          {type === "account" ? <>Balance</> : <>Total Expenses</>}
        </span>
        <p className="text-sm font-bold">
          <span className="font-semibold text-zinc-500">R$ </span>
          {value}
        </p>
      </div>
    </div>
  );
}
