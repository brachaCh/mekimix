export const InfoCard = ({
    title,
    value,
    icon
  }: {
    title: string;
    value: string | number;
    icon?: React.ReactNode;
  }) => (
    <div className="bg-white rounded-xl p-4 shadow-card flex items-center gap-4">
      <div className="bg-blue-100 text-blue-700 rounded-full p-3">{icon}</div>
      <div>
        <h4 className="text-sm text-gray-500">{title}</h4>
        <p className="text-xl font-bold text-gray-900">{value}</p>
      </div>
    </div>
  );
  