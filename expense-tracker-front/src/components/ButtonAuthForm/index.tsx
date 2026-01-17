type ButtonAuthFormProps = {
  name: string;
  isPending: boolean;
};
export function ButtonAuthForm({ name, isPending }: ButtonAuthFormProps) {
  return (
    <button
      type="submit"
      disabled={isPending}
      className="w-full bg-blue-400 py-3 rounded-md cursor-pointer hover:bg-blue-500 transition-all"
    >
      {name}
    </button>
  );
}
