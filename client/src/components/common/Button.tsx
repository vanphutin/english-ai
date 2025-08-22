import type { ButtonHTMLAttributes, ReactNode } from "react";
import { LoadingSpinner } from "./LoadingSpinner";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "danger";
  isLoading?: boolean;
  children: ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = "primary",
  isLoading = false,
  children,
  className = "",
  disabled,
  ...props
}) => {
  const base =
    "inline-flex items-center justify-center rounded-xl px-5 py-2.5 text-sm font-medium transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 shadow-sm hover:shadow-md";

  const styles = {
    primary:
      "bg-accent text-white hover:opacity-90 focus-visible:ring-blue-500",
    secondary:
      "bg-surface text-base border border-color hover:bg-muted focus-visible:ring-gray-300",
    danger: "bg-error text-white hover:opacity-90 focus-visible:ring-red-500",
  };

  const disabledCls = "opacity-50 cursor-not-allowed";

  return (
    <button
      className={`${base} ${styles[variant]} ${
        disabled || isLoading ? disabledCls : ""
      } ${className}`}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? <LoadingSpinner className="mr-2 h-4 w-4" /> : null}
      {children}
    </button>
  );
};
