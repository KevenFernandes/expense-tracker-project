export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div>
      {children}
      <footer className="bg-blue-200 flex justify-center items-center py-4">
        <div className="text-xs font-semibold text-zinc-500">
          Feito por Keven Fernandes 2025
        </div>
      </footer>
    </div>
  );
}
