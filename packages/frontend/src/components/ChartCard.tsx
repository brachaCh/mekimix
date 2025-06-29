import React from 'react';

type ChartCardProps = {
  title: string;
  children?: React.ReactNode;
  onExportClick?: () => void;
};

const ChartCard = ({ title, children, onExportClick }: ChartCardProps) => {
  const hasChildren = !!children && React.Children.toArray(children).length > 0;

  return (
    <div className="p-6 rounded-2xl shadow-md bg-white">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold">{title}</h2>
        {onExportClick && (
          <button
            onClick={onExportClick}
            className="px-4 py-2 text-sm font-medium border border-gray-300 rounded-md text-gray-700 hover:bg-gray-100 transition"
          >
            הורד תרשמים/PDF
          </button>
        )}
      </div>
      <div>
        {hasChildren ? (
          children
        ) : (
          <p className="text-gray-500 italic">אין תוכן להצגה</p>
        )}
      </div>
    </div>
  );
};

export default ChartCard;
