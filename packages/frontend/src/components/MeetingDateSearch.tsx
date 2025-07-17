import React from "react";
import { cn } from "../utils/cn";

interface MeetingDateSearchProps {
  onDateSelect: (date: string) => void;
  value?: string;
}

const MeetingDateSearch: React.FC<MeetingDateSearchProps> = ({ onDateSelect, value }) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedDate = e.target.value;
    if (selectedDate.length === 10) {
      onDateSelect(selectedDate);
    } else {
      onDateSelect("");
    }
  };

  const handleReset = () => {
    onDateSelect("");
  };

  return (
    <div className="flex justify-end mb-4">
      <label className="flex items-center gap-3 text-sm font-medium text-text-main">
        <span>חיפוש לפי תאריך:</span>
        <input
          type="date"
          value={value}
          onChange={handleChange}
          className={cn(
            "rounded-xl px-4 py-2 text-base font-sans",
            "bg-white text-text-main border border-border shadow-sm",
            "focus:outline-none focus:ring-2 focus:ring-primary"
          )}
        />
        {value && (
          <button
            type="button"
            onClick={handleReset}
            className="text-sm text-gray-600 underline hover:text-gray-800"
          >
            איפוס
          </button>
        )}
      </label>
    </div>
  );
};

export default MeetingDateSearch;
