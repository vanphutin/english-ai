interface ErrorMessageProps {
  message: string;
  className?: string;
}

export const ErrorMessage = ({
  message,
  className = "",
}: ErrorMessageProps) => (
  <div
    className={`rounded-lg bg-error/10 border border-error/20 text-error p-4 text-sm ${className}`}
  >
    {message}
  </div>
);
