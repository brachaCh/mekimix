import React from "react";
import Button from "./UI/Button";
interface NotificationItemProps {
  id: string;
  content: string;
  dateTime: string;
  status: "read" | "unread";
  onDelete: (id: string) => void;
  onUpdate: (id: string) => void;
}
export const NotificationItem: React.FC<NotificationItemProps> = ({
  id,
  content,
  dateTime,
  status,
  onDelete,
  onUpdate,
}) => {
  const displayDate = !isNaN(Date.parse(dateTime))
    ? new Date(dateTime).toLocaleString("he-IL", {
        dateStyle: "short",
        timeStyle: "short",
      })
    : "תאריך לא תקין";
  return (
    <div className="bg-white shadow-card rounded-2xl p-4 mb-3 flex flex-col relative" dir="rtl">
      {/* נקודה אדומה באמצע ימין */}
      {status === "unread" && (
        <span className="absolute 
         bg-transparentabsolute top-1/2 right-2 -translate-y-1/2 w-2 h-2 rounded-full border
          border-red-500 bg-transparent"></span>
      )}
      <div className="flex justify-between items-start mb-3">
        <div className="text-base text-text-main text-right flex-1">{content}</div>
        <div className="text-sm text-gray-500 whitespace-nowrap ms-4">
          {displayDate}
        </div>
      </div>
      <div className="flex justify-start gap-2 mt-2">
        <Button variant="outline" size="sm" onClick={() => onUpdate(id)}>
          ערוך
        </Button>
        <Button variant="danger" size="sm" onClick={() => onDelete(id)}>
          מחק
        </Button>
      </div>
    </div>
  );
};