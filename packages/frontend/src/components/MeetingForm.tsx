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
  "total_income",
  "total_expenses",
  "income_expense_difference",
  "current_debt_amount",
  "one_time_debt_repayment",
  "monthly_debt_repayment",
  "difference_after_repayment",
  "short_term_savings",
  "long_term_savings",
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
    total_income: 0,
    total_expenses: 0,
    current_debt_amount: 0,
    income_expense_difference: 0,
    one_time_debt_repayment: 0,
    monthly_debt_repayment: 0,
    difference_after_repayment: 0,
    short_term_savings: 0,
    long_term_savings: 0,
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
      updatedData.income_expense_difference =
        updatedData.total_income - updatedData.total_expenses;
      updatedData.difference_after_repayment =
        updatedData.income_expense_difference -
        updatedData.one_time_debt_repayment -
        updatedData.monthly_debt_repayment;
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
                {formatCurrency(financialData.total_income)}
              </div>
            </div>
            <div>
              <div className="text-sm text-gray-500">סה״כ הוצאות</div>
              <div className="text-lg font-bold text-danger">
                {formatCurrency(financialData.total_expenses)}
              </div>
            </div>
            <div>
              <div className="text-sm text-gray-500">סך חיסכון</div>
              <div className="text-lg font-bold text-primary">
                {formatCurrency(
                  financialData.short_term_savings + financialData.long_term_savings
                )}
              </div>
            </div>
            <div>
              <div className="text-sm text-gray-500">יתרה נטו</div>
              <div
                className={`text-lg font-bold ${financialData.difference_after_repayment >= 0
                    ? "text-success"
                    : "text-danger"
                  }`}
              >
                {formatCurrency(financialData.difference_after_repayment)}
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
const translateField = (field: keyof FinancialData): string => {
  const map: Record<keyof FinancialData, string> = {
    id: "מזהה",
    total_income: "סך הכנסות",
    total_expenses: "סך הוצאות",
    current_debt_amount: "סכום חוב נוכחי",
    income_expense_difference: "הפרש הכנסות/הוצאות",
    one_time_debt_repayment: "החזר חוב חד פעמי",
    monthly_debt_repayment: "החזר חוב חודשי",
    difference_after_repayment: "יתרה לאחר החזרת חובות",
    short_term_savings: "חיסכון קצר מועד",
    long_term_savings: "חיסכון ארוך מועד",
    created_at: "תאריך יצירה",
    updated_at: "תאריך עדכון"
  };
  return map[field] || field;
}
export default MeetingForm;
