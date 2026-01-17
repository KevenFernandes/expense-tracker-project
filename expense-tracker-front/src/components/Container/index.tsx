export function Container({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen">
      <div className="min-h-screen w-full max-w-7xl mx-auto px-4 mb-10">
        {children}
      </div>
    </div>
  );
}
