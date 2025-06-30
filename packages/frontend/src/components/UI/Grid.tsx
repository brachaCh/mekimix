import React from 'react';

type CustomGridProps = {
  children: React.ReactNode;
};

const Grid = ({ children }: CustomGridProps) => {
  return (
    <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 p-4">
      {children}
    </div>
  );
};

export default Grid;
