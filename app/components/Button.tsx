import type { ButtonHTMLAttributes } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement>;

export default function Button(props: ButtonProps) {
  const { className, children, ...buttonProps } = props;
  return (
    <button
      className={`rounded bg-blue-900 px-4 py-2 text-white hover:bg-slate-700 ${className ?? ""}`}
      {...buttonProps}
    >
      {children}
    </button>
  );
}
