import React from "react";

interface NotificationItemProps {
  content: string;
  dateTime: string;
}

export const NotificationItem: React.FC<NotificationItemProps> = ({ content, dateTime }) => {
  return (
    <div className="bg-white shadow-md rounded-2xl p-4 mb-3 flex flex-col sm:flex-row sm:justify-between sm:items-center">
      <div className="text-base text-gray-800 mb-2 sm:mb-0">{content}</div>
      <div className="text-sm text-gray-500">{new Date(dateTime).toLocaleString()}</div>
    </div>
  );
};
