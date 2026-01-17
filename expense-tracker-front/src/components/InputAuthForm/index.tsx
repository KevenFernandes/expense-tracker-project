import { LucideProps } from "lucide-react";

type InputAuthFormProps = {
  Icon: React.ForwardRefExoticComponent<
    Omit<LucideProps, "ref"> & React.RefAttributes<SVGSVGElement>
  >;
  id: string;
} & React.InputHTMLAttributes<HTMLInputElement>;

export function InputAuthForm({ Icon, id, ...props }: InputAuthFormProps) {
  return (
    <div className="flex items-center text-zinc-400 bg-blue-50 p-3 rounded-md gap-2">
      <label htmlFor={id} className="flex items-center gap-1 font-semibold">
        <Icon />
      </label>
      <input {...props} id={id} className="outline-0 text-zinc-600 font-sans" />
    </div>
  );
}
