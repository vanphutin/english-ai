interface LoadingSpinnerProps {
  className?: string;
  size?: number; // cho phép tuỳ chỉnh kích thước (px)
}

export const LoadingSpinner = ({
  className = "",
  size = 24,
}: LoadingSpinnerProps) => {
  return (
    <div
      style={{ width: size, height: size }}
      className={`
        animate-spin rounded-full 
        border-2 border-transparent 
        bg-gradient-to-tr from-accent to-accent-light 
        p-[2px] 
        ${className}
      `}
    >
      <div className="h-full w-full rounded-full bg-bg"></div>
    </div>
  );
};
