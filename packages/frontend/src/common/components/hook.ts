import { useState } from 'react';
import {startOfMonth,endOfMonth,startOfWeek,endOfWeek,addDays,addMonths,subMonths,isSameMonth,} from 'date-fns';

export const useCalendar= ()=> {
    const [currentDate,setCurrentDate] = useState(new Date());

    const nextMonth= () =>{
        setCurrentDate((prev)=>addMonths(prev,1))
    }

    const prevMonth = () => {
        setCurrentDate((prev) => subMonths(prev,1))
    } 

    const CalendarDays = () => {
        const start = startOfWeek(startOfMonth(currentDate),{ weekStartsOn : 0 });
        const end = endOfWeek(endOfMonth(currentDate),{ weekStartsOn :0 });
        
        const days = [];
        let day = start;
        
        while (day <= end)
        {
            days.push
            (
                {
                    date: day,
                    isCurrentMonth:isSameMonth(day,currentDate)

                }
            );
            day = addDays(day, 1);
        }
        return days;
    };
    return{
        currentDate,
        nextMonth,
        prevMonth,
        days: CalendarDays(),
    }
};


