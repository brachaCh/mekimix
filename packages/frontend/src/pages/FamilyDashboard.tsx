import React from "react";
import { CardSimple } from "../components/UI/Card";
import Button from "../components/UI/Button";
import Input from "../components/UI/Input";
import { UserIcon, MailIcon, PhoneIcon, MapPinIcon } from "lucide-react";
import MeetingHistory from "../components/MeetingHistory";
import { useParams } from "react-router-dom";

const FamilyDashboard = () => {
  const { id: familyId } = useParams<{ id: string }>();
  return (
    <div className="p-6 min-h-screen text-right font-sans bg-background text-text-main">
      <header className="text-center mb-8">
        <h1 className="text-3xl font-bold text-primary">לוח משפחה</h1>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8 items-start">
        <CardSimple className="flex flex-col items-center text-center p-6">
          <div className="mb-4">
            <UserIcon className="w-8 h-8 text-gray-600" />
          </div>
          <h2 className="text-lg font-semibold mb-2">משפחת כהן</h2>
          <p className="text-sm flex items-center gap-2 mb-1">
            <PhoneIcon className="w-4 h-4" /> 050-1234567
          </p>
          <p className="text-sm flex items-center gap-2 mb-1">
            <MailIcon className="w-4 h-4" /> cohen@gmail.com
          </p>
          <p className="text-sm flex items-center gap-2 mb-1">
            <MapPinIcon className="w-4 h-4" /> ירושלים
          </p>
          <p className="text-sm">מספר ילדים: 5</p>
          <p className="text-sm">מצב משפחתי</p>
          <Button className="mt-4" variant="outline" size="sm">
            הוסף פגישה
          </Button>
        </CardSimple>

        <div className="lg:col-span-2">
          <CardSimple className="p-4 h-full">
            <h2 className="text-lg font-semibold text-center mb-2">
              דוח הכנסות, הוצאות וחובות לפי חודשים
            </h2>
            <p className="text-sm text-center mb-4">
              גרף השוואתי של הכנסות, הוצאות וחובות לאורך השנה
            </p>
            <div className="w-full h-[250px] bg-gray-100 rounded-xl" />
          </CardSimple>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <CardSimple className="p-4">
          <h2 className="text-lg font-semibold mb-2">היסטורית משימות</h2>
          <Input placeholder="חיפוש לפי משימה..." className="mb-4" />
          <table className="w-full text-sm text-right border border-border rounded-xl overflow-hidden">
            <thead className="bg-muted">
              <tr>
                <th className="p-2">שם משימה</th>
                <th className="p-2">סטטוס</th>
                <th className="p-2">פעולות</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-border">
                <td className="p-2">בהתחלה</td>
                <td className="p-2">בתהליך</td>
                <td className="p-2 text-blue-600 underline cursor-pointer">
                  פרטים מחיקה עדכון
                </td>
              </tr>
              <tr className="border-t border-border">
                <td className="p-2">הושלם</td>
                <td className="p-2">הושלם</td>
                <td className="p-2 text-blue-600 underline cursor-pointer">
                  פרטים מחיקה עדכון
                </td>
              </tr>
            </tbody>
          </table>
        </CardSimple>

        <CardSimple className="p-4">
          <MeetingHistory familyId={familyId!} />

          {/* <h2 className="text-lg font-semibold mb-2">היסטורית פגישות</h2>
          <div className="flex gap-2 mb-4">
            <Input placeholder="חיפוש..." />
            <Input type="date" className="w-40" />
          </div>
          <table className="w-full text-sm text-right border border-border rounded-xl overflow-hidden">
            <thead className="bg-muted">
              <tr>
                <th className="p-2">תאריך פגישה</th>
                <th className="p-2">מספר פגישה</th>
                <th className="p-2">פעולות</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-border">
                <td className="p-2">01/05/2023</td>
                <td className="p-2">6</td>
                <td className="p-2 text-blue-600 underline cursor-pointer">
                  פרטים מחיקה עדכון
                </td>
              </tr>
              <tr className="border-t border-border">
                <td className="p-2">01/07/2023</td>
                <td className="p-2">8</td>
                <td className="p-2 text-blue-600 underline cursor-pointer">
                  פרטים מחיקה עדכון
                </td>
              </tr>
            </tbody>
          </table> */}
        </CardSimple>
      </div>
    </div>
  );
};

export default FamilyDashboard;
