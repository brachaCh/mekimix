import React, { useEffect, useState } from "react";
import { Family } from "../../../shared/src/types/Family";
import { CardSimple } from "../components/UI/Card";

const NewFamiliesThisMonth = () => {
  const [families, setFamilies] = useState<Family[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchNewFamilies = async () => {
      try {
        const response = await fetch("/api/families/new-this-month");
        if (!response.ok) {
          throw new Error("Failed to fetch families");
        }
        const data = await response.json();
        setFamilies(data);
      } catch (err: any) {
        setError(err.message || "Unknown error");
      } finally {
        setLoading(false);
      }
    };

    fetchNewFamilies();
  }, []);

  if (loading) return <p className="text-center">טוען נתונים...</p>;
  if (error) return <p className="text-center text-red-500">שגיאה: {error}</p>;

  if (families.length === 0) {
    return <p className="text-center text-gray-500">לא נמצאו משפחות חדשות החודש</p>;
  }

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold text-primary text-center">משפחות חדשות שנפגשו החודש</h2>
      <CardSimple className="p-4 rounded-xl shadow-md border border-border bg-white max-h-64 overflow-y-auto">
        <ul className="list-disc pr-4 space-y-1 text-right">
          {families.map((family) => (
            <li key={family.id}>
              {family.name_a} &nbsp;|&nbsp; {family.name_b}
            </li>
          ))}
        </ul>
      </CardSimple>
    </div>
  );
};

export default NewFamiliesThisMonth;
