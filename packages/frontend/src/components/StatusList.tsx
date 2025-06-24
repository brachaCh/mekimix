import { useSelector } from 'react-redux';
import { RootState } from '../store/rootReducer';
import { Family } from '../store/slices/familiesSlice'; 

const StatusList = () => {
const families = useSelector((state: RootState) => state.families.items);

  return (
    <ul className="p-4">
      {families.map((family: Family) => (
        <li key={family.id}>
          {family.name} - {family.status === 'ok' ? '🟢' : '🔴'}
        </li>
      ))}
    </ul>
  );
};

export default StatusList;