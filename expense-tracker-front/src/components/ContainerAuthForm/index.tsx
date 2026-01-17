type AuthContainerProps = {
  title: string;
  children: React.ReactNode;
};
export function AuthContainerForm({ title, children }: AuthContainerProps) {
  return (
    <div className="bg-blue-100 px-4 flex justify-center py-8 rounded-2xl flex-col items-center gap-4">
      <h1 className="text-2xl font-semibold text-zinc-600">{title}</h1>
      {children}
    </div>
  );
}
