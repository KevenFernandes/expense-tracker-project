type InputFormProps = {
  label?: string;
  id: string;
  name: string;
  value: string | number;
  disabled: boolean;
} & React.InputHTMLAttributes<HTMLInputElement>;

export function InputForm({
  label,
  id,
  name,
  type,
  value,
  disabled,
  ...props
}: InputFormProps) {
  return (
    <div className="flex flex-col">
      {label && <label htmlFor={id}>{label}</label>}
      <input
        {...props}
        type={type}
        name={name}
        id={id}
        defaultValue={value}
        className="bg-blue-200 rounded-sm border border-zinc-500 pl-2 placeholder:text-sm py-1 [&::-webkit-inner-spin-button]:appearance-none"
        disabled={disabled}
      />
    </div>
  );
}
