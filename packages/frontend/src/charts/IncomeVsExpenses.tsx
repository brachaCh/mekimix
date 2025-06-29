import { ResponsiveLine } from '@nivo/line';
import { FC } from 'react';

const mockData = [
  {
    id: 'Income',
    data: [
      { x: 'Jan', y: 5000 },
      { x: 'Feb', y: 6200 },
      { x: 'Mar', y: 5800 },
      { x: 'Apr', y: 7000 },
    ],
  },
  {
    id: 'Expenses',
    data: [
      { x: 'Jan', y: 3000 },
      { x: 'Feb', y: 3500 },
      { x: 'Mar', y: 4000 },
      { x: 'Apr', y: 3800 },
    ],
  },
];

const IncomeVsExpenses: FC = () => (
  <div style={{ height: 400 }}>
    <ResponsiveLine
      data={mockData}
      margin={{ top: 50, right: 50, bottom: 50, left: 60 }}
      xScale={{ type: 'point' }}
      yScale={{ type: 'linear', min: 'auto', max: 'auto', stacked: false }}
      axisBottom={{
        legend: 'Month',
        legendPosition: 'middle',
        legendOffset: 36,
      }}
      axisLeft={{
        legend: 'Amount',
        legendPosition: 'middle',
        legendOffset: -40,
      }}
      colors={{ scheme: 'category10' }}
      pointSize={6}
      useMesh={true}
    />
  </div>
);

export default IncomeVsExpenses;