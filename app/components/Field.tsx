import type { InputHTMLAttributes } from "react";

type FieldProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  inputClassName?: string;
};

export default function Field(props: FieldProps) {
  const { className, label, inputClassName, ...inputProps } = props;
  return (
    <label className={`flex flex-col gap-2 ${className ?? ""}`}>
      <span>{label}</span>
      <input
        className={`w-full rounded border border-slate-400 bg-white p-2 text-slate-900 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100 ${inputClassName ?? ""}`}
        {...inputProps}
      />
    </label>
  );
}
