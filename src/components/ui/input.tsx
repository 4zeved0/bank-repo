import { cn } from "../../app/libs/utils";

export function Input({ className, ...props }: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn(
        "w-full h-10 px-3 rounded-md border border-gray-200 bg-(--input) text-(--foreground) placeholder:text-(--muted-foreground) focus:ring-2 focus:ring-(--primary) outline-none transition",
        className
      )}
      {...props}
    />
  );
}