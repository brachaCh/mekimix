import { useDispatch } from "react-redux";
import { setMeetingType, setFamily } from "../store/slices/calendarFiltersSlice";

const CalendarFilters=()=>{
    const dispatch=useDispatch();

    return (
    <div className="flex items-center gap-4 bg-secondary p-4 rounded-2xl shadow-card border border-border w-fit">
      <select
        onChange={(e) => dispatch(setMeetingType(e.target.value))}
        className="p-2 rounded-xl border border-border bg-background text-text-main focus:outline-none focus:ring-2 focus:ring-primary"
      >
        <option value="">כל הסוגים</option>
        <option value="ייעוץ">בניית תוכנית</option>
        <option value="טיפול">פגישה רגילה</option>
      </select>

   <input
  type="text"
  placeholder="הקלידי שם משפחה"
  onChange={(e) => dispatch(setFamily(e.target.value))}
  className="p-2 rounded-xl border border-border bg-background text-text-main focus:outline-none focus:ring-2 focus:ring-primary"/>
    </div>
  );
};

export default CalendarFilters;