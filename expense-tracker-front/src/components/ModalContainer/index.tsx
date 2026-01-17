type ModalContainerProps = {
  children: React.ReactNode;
};

export function ModalContainer({ children }: ModalContainerProps) {
  return (
    <div className="absolute bg-white/20 backdrop-blur-xs w-full min-h-full flex items-center justify-center top-0 px-4">
      <div className="w-xl border-2 border-blue-300 bg-white p-4 rounded-lg font-sans">
        {children}
      </div>
    </div>
  );
}
