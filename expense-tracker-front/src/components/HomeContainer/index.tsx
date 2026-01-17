type HomeContainerProps = {
  children: React.ReactNode;
};
export function HomeContainer({ children }: HomeContainerProps) {
  return (
    <div className="flex w-full p-2 flex-1">
      <div className="bg-blue-200 rounded-2xl p-2 w-full flex items-center justify-center">
        {children}
      </div>
    </div>
  );
}
