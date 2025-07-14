import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { newMeetingSchema, MeetingFormValues } from "../schemas/newMeetingSchema";
import Button from "../../../components/UI/Button";
import { useAddNewMeetingMutation } from "../calendarAPI";
import { useDispatch } from "react-redux";
import { addMeeting } from "../../../store/slices/calendarSlice";

const NewMeetingForm: React.FC = () => {

  const { register,handleSubmit,reset,formState: { errors }} = useForm<MeetingFormValues>(
    { 
      resolver: zodResolver(newMeetingSchema),
      mode: "onChange" 
    }
  );

  const [addNewMeeting,  {isLoading} ] = useAddNewMeetingMutation();
  const dispatch=useDispatch();
  
  const onSubmit = async (data: MeetingFormValues) => {
  try {

   await addNewMeeting(data).unwrap();
   dispatch(addMeeting({
  ...data,
  id:" ",
  family_id: "",
  mentor_id:  "",
  meeting_number: 0,
  date: data.date ,
  location: data.location ,
  attendees: data.attendees.split(",").map((name) => name.trim()),
  recommendations:  "",
  next_meeting_date: "",
  pdf_generated: false,
  email_sent: false,
  financial_data_id: "",
}));

    alert("הפגישה נוספה בהצלחה");
    reset();
  } catch (error) {
    console.error("שגיאה בשליחת פגישה:", error);
    alert("אירעה שגיאה בשליחת הפגישה");
  }
};

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded-lg shadow-lg mt-10">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <input
          type="text"
          {...register("family")}
          placeholder="שם משפחה"
          className="w-full border p-2 rounded"
        />

        {errors.family && (
        <p className="text-red-500 text-sm">{errors.family.message}</p>
        )}

        <input
          type="date"
          {...register("date")}
          className="w-full border p-2 rounded"
        />

        {errors.date && (
        <p className="text-red-500 text-sm">{errors.date.message}</p>
        )}

        <input
          type="text"
          {...register("location")}
          placeholder="מיקום"
          className="w-full border p-2 rounded"
        />

        {errors.location && (
        <p className="text-red-500 text-sm">{errors.location.message}</p>
        )}

        <input
          type="text"
          {...register("attendees")}
          placeholder="משתתפים"
          className="w-full border p-2 rounded"
        />

        {errors.attendees && (
        <p className="text-red-500 text-sm">{errors.attendees.message}</p>
        )}
        
        <Button
          type="submit"
          className="bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600"
        >
        {isLoading ? "שולח..." : "שלח פגישה"}
        </Button>
      </form>
    </div>
  );
};

export default NewMeetingForm;


