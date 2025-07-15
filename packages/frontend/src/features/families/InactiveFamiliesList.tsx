import React from 'react';
interface InactiveFamily {
  id: string;
  name: string;
  lastMeetingDate: string | null;
}

interface Props {
  families: InactiveFamily[];
}

const InactiveFamiliesList: React.FC<Props> = ({ families }) => {
  return (
    <div className="bg-white p-4 shadow rounded h-full flex flex-col text-right">
      <h2 className="text-base font-semibold text-gray-800 mb-2 border-b pb-1">
        משפחות שלא נפגשו בחודש האחרון
      </h2>
      <div className="overflow-y-auto flex-1 pr-1 space-y-2">
        {families.length === 0 ? (
          <p className="text-sm text-gray-500">כל המשפחות נפגשו החודש </p>
        ) : (
          families.map((family) => (
            <div
              key={family.id}
              className="bg-gray-50 p-2 rounded flex justify-between items-center text-sm text-gray-700 hover:bg-gray-100"
            >
              <span className="font-medium">{family.name}</span>
              <span className="text-xs text-gray-500">
                {family.lastMeetingDate ? `פגישה אחרונה: ${family.lastMeetingDate}` : 'לא נפגשו אף פעם'}
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default InactiveFamiliesList;
