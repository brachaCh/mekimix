import React, { useRef } from 'react';
import { ResponsivePie, ComputedDatum } from '@nivo/pie';
import ChartCard from '../components/ChartCard';
import { toPng } from 'html-to-image';

type SpendingDatum = {
  id: string;
  value: number;
  percentage: string;
};

const rawData: Omit<SpendingDatum, 'percentage'>[] = [
  { id: 'Rent', value: 3500 },
  { id: 'Food', value: 2000 },
  { id: 'Electricity', value: 400 },
  { id: 'Water', value: 250 },
  { id: 'Internet & Mobile', value: 300 },
  { id: 'Education', value: 600 },
  { id: 'Health', value: 500 },
  { id: 'Transportation', value: 700 },
];

const FamilySpendingPie = () => {
const chartRef = useRef<HTMLDivElement>(null);

  if (!rawData || rawData.length === 0) {
    return (
      <ChartCard title="חלוקת הוצאות משפחתיות">
        <p className="text-gray-500 italic">אין נתונים להצגה</p>
      </ChartCard>
    );
  }

  const total = rawData.reduce((sum, item) => sum + item.value, 0);
  let remaining = 100.0;

  const mockSpendingData: SpendingDatum[] = rawData.map((item, index) => {
    const rawPercent = (item.value / total) * 100;
    const roundedPercent =
      index === rawData.length - 1
        ? +remaining.toFixed(1)
        : Math.round(rawPercent * 10) / 10;

    remaining -= roundedPercent;

    return {
      ...item,
      percentage: roundedPercent.toFixed(1),
    };
  });

  const handleExport = () => {
    if (!chartRef.current) return;

    toPng(chartRef.current, { cacheBust: true })
      .then((dataUrl) => {
        const link = document.createElement('a');
        link.download = 'family-spending-pie.png';
        link.href = dataUrl;
        link.click();
      })
      .catch((err) => {
        console.error('Export failed:', err);
      });
  };

  return (
    <ChartCard title="חלוקת הוצאות משפחתיות" onExportClick={handleExport}>
      <div ref={chartRef} style={{ height: 300 }}>
        <ResponsivePie<SpendingDatum>
          data={mockSpendingData}
          margin={{ top: 40, right: 80, bottom: 80, left: 80 }}
          innerRadius={0.5}
          padAngle={0.7}
          cornerRadius={3}
          activeOuterRadiusOffset={8}
          colors={[
            '#FF6384', '#FF9F40', '#FFCD56', '#4BC0C0',
            '#36A2EB', '#9966FF', '#00C49F', '#C71585',
          ]}
          borderWidth={1}
          borderColor={{ from: 'color', modifiers: [['darker', 0.2]] }}
          arcLinkLabelsSkipAngle={10}
          arcLinkLabelsTextColor="#000"
          arcLinkLabelsThickness={2}
          arcLinkLabelsColor={{ from: 'color' }}
          arcLabelsSkipAngle={10}
          arcLabelsTextColor={{ from: 'color', modifiers: [['darker', 2]] }}
          arcLabel={(datum: ComputedDatum<SpendingDatum>) => `${datum.data.percentage}%`}
          tooltip={({ datum }: { datum: ComputedDatum<SpendingDatum> }) => (
            <div style={{ padding: 6, fontSize: 14 }}>
              <strong>{datum.id}</strong>: {datum.data.percentage}%
            </div>
          )}
        />
      </div>
    </ChartCard>
  );
};

export default FamilySpendingPie;
