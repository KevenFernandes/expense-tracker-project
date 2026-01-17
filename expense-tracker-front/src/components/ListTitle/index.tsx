export function ListTitle({ title }: { title: string }) {
  return (
    <div className="flex justify-center">
      <h2 className="text-center my-4 text-lg font-semibold">{title}</h2>
    </div>
  );
}
