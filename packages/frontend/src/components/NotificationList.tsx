import React from "react";
import { NotificationItem } from "./NotificationItem";
// import { NotificationItem } from "./NotificationItem";

const mockNotifications = [
  {
    _id: "1",
    content: "תזכורת לפגישה עם המשפחה",
    dateTime: "2025-06-16T09:00:00Z",
  },
  {
    _id: "2",
    content: "משימה חדשה הוקצתה לך",
    dateTime: "2025-06-15T14:30:00Z",
  },
  {
    _id: "3",
    content: "חבר משפחה לא פעיל יותר מ-3 ימים",
    dateTime: "2025-06-14T18:00:00Z",
  },
];

export const NotificationList: React.FC = () => {
  return (
    <div className="max-w-2xl mx-auto px-4 py-6">
      <h2 className="text-xl font-semibold text-gray-800 mb-4 text-center sm:text-left">התראות</h2>
      {mockNotifications.map((n) => (
        <NotificationItem key={n._id} content={n.content} dateTime={n.dateTime} />
      ))}
    </div>
  );
};
// This component renders a list of notifications using the NotificationItem component.
// It uses mock data for demonstration purposes and displays each notification with its content and date/time.