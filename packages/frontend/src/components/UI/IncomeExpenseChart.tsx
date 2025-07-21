import { ResponsiveBar } from '@nivo/bar';

export const IncomeExpenseChart = ({ data }: { data: any[] }) => {
  return (
    <div className="h-[300px] bg-white rounded-xl shadow-card p-4">
      <ResponsiveBar
        data={data}
        keys={['הכנסות', 'הוצאות', 'חובות']}
        indexBy="חודש"
        margin={{ top: 30, right: 20, bottom: 50, left: 60 }}
        padding={0.3}
        colors={{ scheme: 'nivo' }}
        axisBottom={{
          tickSize: 5,
          tickPadding: 5,
          tickRotation: 0,
          legend: 'חודש',
          legendPosition: 'middle',
          legendOffset: 40
        }}
        axisLeft={{
          tickSize: 5,
          tickPadding: 5,
          tickRotation: 0,
          legend: '₪',
          legendPosition: 'middle',
          legendOffset: -40
        }}
        labelSkipWidth={12}
        labelSkipHeight={12}
        legends={[
          {
            dataFrom: 'keys',
            anchor: 'bottom',
            direction: 'row',
            justify: false,
            translateY: 50,
            itemsSpacing: 2,
            itemWidth: 80,
            itemHeight: 20,
            itemDirection: 'left-to-right',
            symbolSize: 12,
            symbolShape: 'circle'
          }
        ]}
      />
    </div>
  );
};
