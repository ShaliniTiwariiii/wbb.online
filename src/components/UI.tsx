import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function Section({ 
  children, 
  id, 
  className, 
  background = "primary" 
}: { 
  children: React.ReactNode; 
  id?: string; 
  className?: string; 
  background?: "primary" | "secondary" | "dark";
}) {
  const bgColors = {
    primary: "bg-white",
    secondary: "bg-slate-50",
    dark: "bg-slate-900 text-white",
  };

  return (
    <section id={id} className={cn("section-padding", bgColors[background], className)}>
      {children}
    </section>
  );
}

export function Card({ 
  children, 
  className,
  hover = true
}: { 
  children: React.ReactNode; 
  className?: string;
  hover?: boolean;
}) {
  return (
    <div className={cn(
      "p-8 rounded-2xl border border-slate-100 bg-white shadow-sm",
      hover && "transition-all duration-300 hover:shadow-xl hover:-translate-y-1 hover:border-blue-100",
      className
    )}>
      {children}
    </div>
  );
}

export function Badge({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-block px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold uppercase tracking-wider mb-4">
      {children}
    </span>
  );
}
