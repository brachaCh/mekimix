import React from "react";
import { cn } from "../../utils/cn";

interface GridProps {
  children: React.ReactNode;
  columns?: 2 | 3 | 4;
  className?: string;
}

export const Grid = ({ children, columns = 3, className }: GridProps) => {
  const gridCols = {
    2: "grid-cols-1 sm:grid-cols-2",
    3: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
    4: "grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4",
  };

  return (
    <div className={cn("grid gap-6 p-4", gridCols[columns], className)}>
      {children}
    </div>
  );
};