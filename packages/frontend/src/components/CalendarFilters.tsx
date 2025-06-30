import { useDispatch } from "react-redux";
import { setMeetingType, setFamily } from "../store/slices/calendarFiltersSlice";

const CalendarFilters=()=>{
    const dispatch=useDispatch();

    return (
    <div className="flex gap-4">
      <select onChange={(e) => dispatch(setMeetingType(e.target.value))}>
        <option value="">כל הסוגים</option>
        <option value="ייעוץ">בניית תוכנית</option>
        <option value="טיפול">פגישה רגילה</option>
      </select>

   <input
  type="text"
  placeholder="הקלידי שם משפחה"
  onChange={(e) => dispatch(setFamily(e.target.value))}
  className="border p-2 rounded"
/>
    </div>
  );
};

export default CalendarFilters;