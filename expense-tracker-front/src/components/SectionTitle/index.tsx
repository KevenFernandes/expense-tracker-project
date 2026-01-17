export function SectionTitle({ title }: { title: string }) {
  return (
    <header>
      <h1 className="text-xl my-2 font-bold text-zinc-700">{title}</h1>
      <div className="w-full h-0.5 bg-zinc-300 mb-4"></div>
    </header>
  );
}
