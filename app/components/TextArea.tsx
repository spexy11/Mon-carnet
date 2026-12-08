import type { TextareaHTMLAttributes } from "react";

type TextAreaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label: string;
};

export default function TextArea(props: TextAreaProps) {
  const { label, ...textareaProps } = props;
  return (
    <label className="flex flex-col gap-2">
      <span>{label}</span>
      <textarea
        rows={8}
        className="w-full rounded border border-slate-400 bg-white p-2 text-slate-900 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
        {...textareaProps}
      />
    </label>
  );
}
