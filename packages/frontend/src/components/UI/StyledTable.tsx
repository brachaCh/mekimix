import React from "react";
import { cn } from "../../utils/cn";

interface Column {
  label: string;
  accessor: string;
  width?: string;
  className?: string;
  render?: (value: any, row: any) => React.ReactNode;
}

interface StyledTableProps {
  columns: Column[];
  data: any[];
  className?: string;
}

const StyledTable: React.FC<StyledTableProps> = ({ columns, data, className }) => {
  return (
    <div className={cn("overflow-x-auto border border-border rounded-xl bg-white", className)}>
      <table className="min-w-full text-sm text-right font-sans">
        <thead className="bg-muted text-gray-700 font-semibold">
          <tr>
            {columns.map((col, idx) => (
              <th key={idx} className={cn("p-4", col.className)} style={{ width: col.width }}>
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {data.map((row, idx) => (
            <tr key={idx}>
              {columns.map((col, cidx) => (
                <td key={cidx} className="p-4 whitespace-nowrap">
                  {col.render ? col.render(row[col.accessor], row) : row[col.accessor]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default StyledTable;
