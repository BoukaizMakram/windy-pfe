import { cn } from "@/lib/utils";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  hover?: boolean;
}

export function Card({ className, hover = false, children, ...rest }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-[28px] bg-card shadow-card",
        hover &&
          "transition-[box-shadow,transform] duration-300 ease-out hover:-translate-y-0.5 hover:shadow-lift",
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  );
}
