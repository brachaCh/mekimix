import React, { useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  selectCurrentMeeting,
  updateFinancialData,
  setNewDate,
  setNewMeetingNumber,
  setNewLocation,
  setNewAttendees,
} from "../store/slices/meetingsSlice";
import type { RootState, AppDispatch } from "../store";
import type { FinancialData } from "../../../shared/src/types/FinancialData";
const financialFieldKeys: (keyof FinancialData)[] = [
  "totalIncome",
  "totalExpenses",
  "incomeExpenseDifference",
  "currentDebtAmount",
  "oneTimeDebtRepayment",
  "monthlyDebtRepayment",
  "differenceAfterRepayment",
  "shortTermSavings",
  "longTermSavings",
];
const MeetingForm: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const currentMeeting = useSelector(selectCurrentMeeting);
  const {
    newDate,
    newMeetingNumber,
    newLocation,
    newAttendees,
  } = useSelector((state: RootState) => state.currentMeeting);
  const [attendeesInput, setAttendeesInput] = React.useState(newAttendees.join(", "));
  const financialData: FinancialData = currentMeeting?.financialData || {
    id: "",
    totalIncome: 0,
    totalExpenses: 0,
    currentDebtAmount: 0,
    incomeExpenseDifference: 0,
    oneTimeDebtRepayment: 0,
    monthlyDebtRepayment: 0,
    differenceAfterRepayment: 0,
    shortTermSavings: 0,
    longTermSavings: 0,
  };
  const handleFinancialChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const { name, value } = e.target;
      const numericValue = Number(value);
      if (numericValue < 0) return;
      const updatedData: FinancialData = {
        ...financialData,
        [name]: numericValue,
      };
      updatedData.incomeExpenseDifference =
        updatedData.totalIncome - updatedData.totalExpenses;
      updatedData.differenceAfterRepayment =
        updatedData.incomeExpenseDifference -
        updatedData.oneTimeDebtRepayment -
        updatedData.monthlyDebtRepayment;
      dispatch(updateFinancialData(updatedData));
    },
    [dispatch, financialData]
  );
  const handleBasicChange = (field: string, value: string | number) => {
    switch (field) {
      case "newDate":
        dispatch(setNewDate(value as string));
        break;
      case "newMeetingNumber":
        dispatch(setNewMeetingNumber(Number(value)));
        break;
    }
  };
  const formatCurrency = (value: number) =>
    new Intl.NumberFormat("he-IL", {
      style: "currency",
      currency: "ILS",
      minimumFractionDigits: 0,
    }).format(value);
  const tryUpdateAttendees = (raw: string) => {
    const updated = raw
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    if (JSON.stringify(updated) !== JSON.stringify(newAttendees)) {
      dispatch(setNewAttendees(updated));
    }
  };
  return (
    <div className="min-h-screen bg-background py-8 px-4">
      <div className="max-w-5xl mx-auto bg-secondary rounded-2xl shadow-card p-8 space-y-12">
        <section>
          <h2 className="text-3xl font-semibold text-text-main mb-6">
            נתונים על הפגישה:
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <input
              type="date"
              value={newDate}
              onChange={(e) => handleBasicChange("newDate", e.target.value)}
              className="input"
              placeholder="תאריך פגישה"
            />
            <input
              type="number"
              value={newMeetingNumber === 0 ? "" : newMeetingNumber}
              onChange={(e) =>
                handleBasicChange("newMeetingNumber", Number(e.target.value))
              }
              className="input"
              placeholder="מספר פגישה אוטומטי"
              min={1}
            />
            <input
              type="text"
              value={newLocation}
              onChange={(e) => dispatch(setNewLocation(e.target.value))}
              className="input"
              placeholder="מקום הפגישה"
            />
            <input
              type="text"
              value={attendeesInput}
              onChange={(e) => {
                const raw = e.target.value;
                setAttendeesInput(raw);
                if (raw.includes(",")) tryUpdateAttendees(raw);
              }}
              onBlur={() => tryUpdateAttendees(attendeesInput)}
              className="input"
              placeholder="משתתפים (מופרדים בפסיקים)"
            />
          </div>
        </section>
        <section>
          <h2 className="text-3xl font-semibold text-text-main mb-6">
              נתונים פיננסיים:
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {financialFieldKeys.map((field) => (
              <div key={field}>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  {translateField(field)}
                </label>
                <input
                  type="number"
                  name={field}
                  value={financialData[field] ?? 0}
                  onChange={handleFinancialChange}
                  min={0}
                  className="input"
                />
              </div>
            ))}
          </div>
        </section>
        <section className="bg-blue-light rounded-xl p-6 shadow-inner">
          <h3 className="text-2xl font-semibold mb-4 text-text-main">סיכום פיננסי:</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-sm text-gray-500">סה״כ הכנסות</div>
              <div className="text-lg font-bold text-success">
                {formatCurrency(financialData.totalIncome)}
              </div>
            </div>
            <div>
              <div className="text-sm text-gray-500">סה״כ הוצאות</div>
              <div className="text-lg font-bold text-danger">
                {formatCurrency(financialData.totalExpenses)}
              </div>
            </div>
            <div>
              <div className="text-sm text-gray-500">סך חיסכון</div>
              <div className="text-lg font-bold text-primary">
                {formatCurrency(
                  financialData.shortTermSavings + financialData.longTermSavings
                )}
              </div>
            </div>
            <div>
              <div className="text-sm text-gray-500">יתרה נטו</div>
              <div
                className={`text-lg font-bold ${financialData.differenceAfterRepayment >= 0
                    ? "text-success"
                    : "text-danger"
                  }`}
              >
                {formatCurrency(financialData.differenceAfterRepayment)}
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
function translateField(field: keyof FinancialData): string {
  const map: Record<keyof FinancialData, string> = {
    id: "מזהה",
    totalIncome: "סך הכנסות",
    totalExpenses: "סך הוצאות",
    currentDebtAmount: "סכום חוב נוכחי",
    incomeExpenseDifference: "הפרש הכנסות/הוצאות",
    oneTimeDebtRepayment: "החזר חוב חד פעמי",
    monthlyDebtRepayment: "החזר חוב חודשי",
    differenceAfterRepayment: "יתרה לאחר החזרת חובות",
    shortTermSavings: "חיסכון קצר מועד",
    longTermSavings: "חיסכון ארוך מועד",
  };
  return map[field] || field;
}
export default MeetingForm;
