import { useSelector } from "react-redux";
import { RootState } from "../../app/store";
import { useGetEventsByMonthQuery } from "../../api/calendarApi";
import CalendarFilters from "../../components/CalendarFilters";

const CalendarView = () => {
  const { meetingType, family } = useSelector((state: RootState) => state.calendarFilters);
  const { data: events = [], isLoading } = useGetEventsByMonthQuery({ meetingType, family });

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">לוח פגישות</h2>

      <CalendarFilters />

      {isLoading ? (
        <p>טוען פגישות...</p>
      ) : events.length === 0 ? (
        <p>לא נמצאו פגישות לפי הסינון</p>
      ) : (
        <ul className="mt-4 space-y-2">
          {events.map((event) => (
            <li key={event.id} className="border p-2 rounded shadow">
              <div><strong>סוג:</strong> {event.type}</div>
              <div><strong>משפחה:</strong> {event.familyName}</div>
              <div><strong>תאריך:</strong> {event.date}</div>
              <div><strong>שעה:</strong> {event.start}</div>
              <div><strong>מיקום:</strong> {event.location}</div>
              <div><strong>מספר פגישה:</strong> {event.meetingNumber}</div>
              <div><strong>נושא הפגישה:</strong> {event.title}</div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default CalendarView;
