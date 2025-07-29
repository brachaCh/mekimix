import React, { useCallback, useState, useEffect } from "react";
import type { FinancialData } from "../../../shared/src/types/FinancialData";
import { useCreateMeetingMutation } from "../api/MeetingsApi";
import { useGetFamilyByIdQuery } from "../api/familyAPI";
import PopupModal from "./PopupModal";
import TaskTable from "./TaskTable";
import OpenTasksList from "./OpenTasksList";
import PdfDownloader from "../utils/generatePdf";
import { de } from "zod/v4/locales";

const financialFieldKeys: (keyof FinancialData)[] = [
  "total_income",
  "total_expenses",
  "current_debt_amount",
  "one_time_debt_repayment",
  "monthly_debt_repayment",
  "short_term_savings",
  "long_term_savings",
];

interface MeetingFormProps {
  userId?: string;
  autoFamilyId?: string;
}

const MeetingForm: React.FC<MeetingFormProps> = ({
  userId,
  autoFamilyId
}) => {
  const [createMeeting, { isLoading: saving, error: saveError }] = useCreateMeetingMutation();
  const [showPopup, setShowPopup] = useState(false);
  const [formData, setFormData] = useState({
    newDate: '',
    newMeetingNumber: 0,
    newLocation: '',
    newAttendees: [] as string[],
    newFamilyId: '',
    newMentorId: '',
    details: '',
  });

  const { data: family, isLoading: familyLoading } = useGetFamilyByIdQuery(
    userId || '',
    { skip: !userId }
  );

  useEffect(() => {
    if (autoFamilyId) {
      setFormData(prev => ({
        ...prev,
        newFamilyId: autoFamilyId
      }));
    } else if (family?.id) {
      setFormData(prev => ({
        ...prev,
        newFamilyId: family.id
      }));
    }
  }, [autoFamilyId, family?.id]);

  const [attendeesInput, setAttendeesInput] = useState('');
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [financialData, setFinancialData] = useState<FinancialData>({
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
  });

  const getErrorMessage = (error: unknown): string => {
    if (!error) return "";
    if (typeof error === "string") return error;
    if (typeof (error as any).status === "string") {
      return (error as any).status;
    }
    if (typeof (error as any).message === "string") {
      return (error as any).message;
    }
    if (typeof (error as any).data === "string") {
      return (error as any).data;
    }
    try {
      return JSON.stringify(error);
    } catch {
      return "Unknown error";
    }
  };

  const handleFinancialChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const { name, value } = e.target;
      const numericValue = Number(value);
      if (numericValue < 0) return;

      setFinancialData(prev => {
        const updatedData: FinancialData = {
          ...prev,
          [name]: numericValue,
        };

        updatedData.income_expense_difference =
          updatedData.total_income - updatedData.total_expenses;
        updatedData.difference_after_repayment =
          updatedData.income_expense_difference -
          updatedData.one_time_debt_repayment -
          updatedData.monthly_debt_repayment;

        return updatedData;
      });
    },
    []
  );

  const handleBasicChange = (field: string, value: string | number) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const tryUpdateAttendees = (raw: string) => {
    const updated = raw
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    setFormData(prev => ({
      ...prev,
      newAttendees: updated
    }));
  };



  const formatCurrency = (value: number) =>
    new Intl.NumberFormat("he-IL", {
      style: "currency",
      currency: "ILS",
      minimumFractionDigits: 0,
    }).format(value);

  const handleSaveMeeting = async () => {
    setSaveSuccess(false);

    try {
      if (!formData.newDate || !formData.newFamilyId || !formData.newMentorId) {
        throw new Error('נא למלא את כל השדות הנדרשים: תאריך, מזהה משפחה ומזהה מנטור');
      }

      const meetingData = {
        date: formData.newDate,
        meeting_number: formData.newMeetingNumber || 1,
        location: formData.newLocation,
        attendees: formData.newAttendees,
        family_id: formData.newFamilyId,
        mentor_id: formData.newMentorId,
        details: formData.details,
      };

      const financialDataToSend = {
        ...financialData,
        id: undefined,
      };

      await createMeeting({
        meetingData,
        financialData: financialDataToSend,
      }).unwrap();

      console.log('✅ Meeting saved successfully');
      setSaveSuccess(true);

      setTimeout(() => {
        setFormData({
          newDate: '',
          newMeetingNumber: 0,
          newLocation: '',
          newAttendees: [],
          newFamilyId: autoFamilyId || family?.id || '',
          newMentorId: '',
          details: '',
        });
        setAttendeesInput('');
        setFinancialData({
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
        });
        setSaveSuccess(false);
      }, 2000);
    } catch (error) {
      console.error('❌ Error saving meeting:', error);
    }
  };



  const isFormValid = !!(formData.newDate && formData.newFamilyId && formData.newMentorId);
  const isFamilyIdReadOnly = !!(userId || autoFamilyId);

  console.log('🔍 Form validation debug:', {
    newDate: formData.newDate,
    newFamilyId: formData.newFamilyId,
    newMentorId: formData.newMentorId,
    isFormValid
  });

  return <>
    {saveError && (
      <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
        ❌ {getErrorMessage(saveError)}
      </div>
    )}

    <div className="min-h-screen bg-background py-8 px-4">
      <div className="max-w-5xl mx-auto bg-secondary rounded-2xl shadow-card p-8 space-y-12">
        <section>
          <h2 className="text-3xl font-semibold text-text-main mb-6">
            נתונים על הפגישה:
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <input
              type="date"
              value={formData.newDate}
              onChange={(e) => handleBasicChange("newDate", e.target.value)}
              className="input"
              placeholder="תאריך פגישה"
              required
            />
            <input
              type="number"
              value={formData.newMeetingNumber === 0 ? "" : formData.newMeetingNumber.toString()}
              onChange={(e) => handleBasicChange("newMeetingNumber", Number(e.target.value))}
              className="input"
              placeholder="מספר פגישה אוטומטי"
              min={1}
            />
            <input
              type="text"
              value={formData.newLocation}
              onChange={(e) => handleBasicChange("newLocation", e.target.value)}
              className="input"
              placeholder="מיקום פגישה"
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
            <div className="relative">
              <input
                type="text"
                value={formData.newFamilyId}
                onChange={(e) => handleBasicChange("newFamilyId", e.target.value)}
                className={`input ${isFamilyIdReadOnly ? 'bg-gray-100 text-gray-600' : ''}`}
                placeholder="מזהה משפחה (Family ID)"
                readOnly={isFamilyIdReadOnly}
                required
              />
              {familyLoading && (
                <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-500"></div>
                </div>
              )}
              {isFamilyIdReadOnly && (
                <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-green-500">
                  🔒
                </div>
              )}
            </div>
            <input
              type="text"
              value={formData.newMentorId}
              onChange={(e) => handleBasicChange("newMentorId", e.target.value)}
              className="input"
              placeholder="מזהה מנטור (Mentor ID)"
              required
            />
          </div>
          {(userId || autoFamilyId) && (
            <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
              <p className="text-blue-700 text-sm text-right">
                {userId && "🔄 מזהה המשפחה נטען אוטומטית מהמערכת"}
                {autoFamilyId && "✅ מזהה המשפחה הועבר אוטומטית"}
              </p>
            </div>
          )}
        </section>

        <section>
          <h2 className="text-3xl font-semibold text-text-main mb-6">
            נתונים פיננסיים:
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {financialFieldKeys.map((field: keyof FinancialData) => (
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

        {/* הערות נוספות הועברו לכאן */}
        <section>
          <h2 className="text-3xl font-semibold text-text-main mb-6">
            הערות נוספות:
          </h2>
        <textarea
          value={formData.details}
          onChange={(e) => handleBasicChange("details", e.target.value)}
          className="input h-32 w-full resize-none border border-black rounded-lg p-3"
          placeholder="הערות על הפגישה"
        />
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

        {formData.newFamilyId && (
          <section>
            <OpenTasksList familyId={formData.newFamilyId} />
          </section>
        )}


        {saveSuccess && (
          <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded">
            ✅ הפגישה נשמרה בהצלחה!
            <PdfDownloader />
          </div>
        )}

        <div className="flex justify-center">
          <button
            onClick={handleSaveMeeting}
            disabled={!isFormValid || saving}
            className={`px-8 py-3 rounded-lg font-semibold text-lg transition-all ${isFormValid && !saving
                ? 'bg-primary text-white hover:bg-primary-dark shadow-lg hover:shadow-xl'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
          >
            {saving ? '💾 שומר...' : '💾 שמור פגישה'}
          </button>
        </div>

        {!isFormValid && (
          <div className="text-center text-gray-600 text-sm">
            *נדרשים: תאריך פגישה, מזהה משפחה, מזהה מנטור
          </div>
        )}

        {showPopup && (
          <PopupModal onClose={() => setShowPopup(false)}>
            <TaskTable />
          </PopupModal>
        )}

        <div className="flex justify-center">
          <button
            onClick={() => setShowPopup(true)}
            className="px-4 py-2 bg-secondary hover:bg-secondary-dark rounded-lg text-text-main font-semibold"
          >
            לניהול והוספת משימות
          </button>
        </div>
      </div>
    </div>
  </>
};

function translateField(field: keyof FinancialData): string {
  const map: Record<keyof FinancialData, string> = {
    id: "מזהה",
    total_income: "סך הכנסות",
    total_expenses: "סך הוצאות",
    current_debt_amount: "סכום חוב נוכחי",
    income_expense_difference: "הפרש הכנסות/הוצאות",
    one_time_debt_repayment: "החזר חוב חד פעמי",
    monthly_debt_repayment: "החזר חוב חודשי",
    difference_after_repayment: "יתרה לאחר החזרת חובות",
    short_term_savings: "חסכון קצר טווח",
    long_term_savings: "חסכון ארוך טווח",
  };
  return map[field] || field;
};

export default MeetingForm;

