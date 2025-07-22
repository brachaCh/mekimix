import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { selectCurrentUser } from '../store/slices/authSlice';
import { useGetAllFamiliesQuery } from '../api/familyAPI';
import { Family } from '../../../shared/src/types/Family';
import { CardSimple } from '../components/UI/Card';
import Button from '../components/UI/Button';
import OpenTasksCounter from '../components/OpenTasksCounter';
import InactiveFamiliesList from '../features/families/InactiveFamiliesList';
import FamilySearch from '../components/FamilySearch';
import FamilyTable from './FamilyTable';

const mockFamilies = [
  { id: '1', name: 'משפחת כהן', lastMeetingDate: '2025-06-01' },
  { id: '2', name: 'משפחת לוי', lastMeetingDate: null },
  { id: '3', name: 'משפחת ישראלי', lastMeetingDate: '2025-05-10' },
];
const MentorDashboard = () => {
  const user = useSelector(selectCurrentUser);
  const navigate = useNavigate();

  const { data: families = [], isLoading } = useGetAllFamiliesQuery();
  const [filteredFamilies, setFilteredFamilies] = useState<Family[]>(families);

  useEffect(() => {
    setFilteredFamilies(families);
  }, [families]);

  return (
    <div className="p-6 min-h-screen text-right font-sans bg-background text-text-main">
      <header className="text-center mb-8">
        <h1 className="text-3xl font-bold text-primary">שלום ל־{user?.name}</h1>
      </header>

      <div className="flex justify-end mb-6 gap-4">
        <CardSimple className="w-40 h-16 flex items-center justify-center font-semibold">
          התראות
        </CardSimple>
        <CardSimple
          onClick={() => navigate(`/profile/${user?.id}`)}
          className="w-40 h-16 flex items-center justify-center font-semibold hover:bg-muted transition cursor-pointer"
        >
          אזור אישי
        </CardSimple>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8 text-center">
        <CardSimple className="h-32 p-0 overflow-hidden rounded-lg">
          <div className="w-full h-full">
            <InactiveFamiliesList families={mockFamilies} />
          </div>
        </CardSimple>

        <CardSimple className="h-32 flex flex-col items-center justify-center text-center gap-2">
          <OpenTasksCounter />
        </CardSimple>

        <CardSimple className="h-32 flex items-center justify-center text-lg font-medium">
          תזכורות אישיות
        </CardSimple>

        <div
          onClick={() => navigate('/calendar')}
          className="bg-white border border-border shadow-card rounded-xl h-32 flex flex-col items-center justify-center hover:bg-muted transition gap-3 p-4 text-text-main text-base font-semibold cursor-pointer"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-8 w-8 text-primary"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M8 7V3m8 4V3m-9 8h10m-11 8h12a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
            />
          </svg>
          לצפייה ביומן האישי
        </div>
      </div>

      <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
        <div className="w-full md:w-2/3">
          <FamilySearch
            families={families}
            onSearchResultsChange={setFilteredFamilies}
          />
        </div>
        <Button
          size="md"
          variant="primary-dark"
          className="h-12 w-40"
          onClick={() => navigate('/add-family')}
        >
          יצירת משפחה חדשה
        </Button>
      </div>

      <CardSimple className="w-full p-4">
        {isLoading ? (
          <p className="text-center">טוען נתונים...</p>
        ) : filteredFamilies.length === 0 ? (
          <p className="text-center text-gray-500">לא נמצאו משפחות תואמות</p>
        ) : (
          <FamilyTable families={filteredFamilies} />
        )}
      </CardSimple>
    </div>
  );
};

export default MentorDashboard;



