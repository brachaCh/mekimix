import { ResponsiveBar } from '@nivo/bar';
import { FC } from 'react';
import { Heading2 } from '../components/UI/Typography';

const data = [
  { חודש: 'ינו', הכנסות: 3500, הוצאות: 2900, חובות: 1800 },
  { חודש: 'פבר', הכנסות: 4900, הוצאות: 2800, חובות: 900 },
  { חודש: 'מרץ', הכנסות: 4300, הוצאות: 2000, חובות: 1300 },
  { חודש: 'אפר', הכנסות: 3200, הוצאות: 2500, חובות: 700 },
  { חודש: 'מאי', הכנסות: 5000, הוצאות: 1500, חובות: 600 },
  { חודש: 'יונ', הכנסות: 3400, הוצאות: 2900, חובות: 1200 },
  { חודש: 'יול', הכנסות: 3700, הוצאות: 3100, חובות: 1100 },
  { חודש: 'אוג', הכנסות: 4200, הוצאות: 3300, חובות: 1400 },
  { חודש: 'ספט', הכנסות: 3900, הוצאות: 2800, חובות: 1000 },
  { חודש: 'אוק', הכנסות: 4500, הוצאות: 3000, חובות: 800 },
  { חודש: 'נוב', הכנסות: 4700, הוצאות: 2600, חובות: 900 },
  { חודש: 'דצמ', הכנסות: 4900, הוצאות: 2400, חובות: 700 },
];

const IncomeVsExpenses: FC = () => (
  <div
    dir="rtl"
    className="min-h-screen flex items-center justify-center bg-background p-6 font-sans text-text-main"
  >
    <div className="w-full max-w-[1800px] bg-secondary rounded-2xl shadow-card p-8 flex flex-col items-center">
      <Heading2 className="mb-6 text-center text-primary">
        דוח הכנסות, הוצאות וחובות לפי חודשים
      </Heading2>

      <div className="w-full overflow-x-auto">
        <div className="min-w-[1500px] h-[500px] bg-muted rounded-xl p-6 shadow-inner">
          <ResponsiveBar
            data={data}
            keys={['הכנסות', 'הוצאות', 'חובות']}
            indexBy="חודש"
            margin={{ top: 70, right: 130, bottom: 70, left: 60 }}
            padding={0.3}
            groupMode="grouped"
            colors={({ id }) =>
              id === 'הכנסות'
                ? '#2e7d32'    
                : id === 'הוצאות'
                  ? '#ffa726'    
                  : '#d32f2f'    
            }
            borderColor={{ from: 'color', modifiers: [['darker', 1.6]] }}
            axisTop={null}
            axisRight={null}
            axisBottom={{
              tickSize: 5,
              tickPadding: 5,
              tickRotation: 0,
              legend: 'חודש',
              legendPosition: 'middle',
              legendOffset: 40,
            }}
            axisLeft={{
              tickSize: 5,
              tickPadding: 5,
              tickRotation: 0,
              legend: 'סכום (₪)',
              legendPosition: 'middle',
              legendOffset: -50,
            }}
            labelSkipWidth={12}
            labelSkipHeight={12}
            labelTextColor={{ from: 'color', modifiers: [['darker', 1.6]] }}
            legends={[
              {
                dataFrom: 'keys',
                anchor: 'top-left',
                direction: 'row',
                justify: false,
                translateX: 0,
                translateY: -50,
                itemsSpacing: 50,
                itemWidth: 80,
                itemHeight: 20,
                symbolSize: 15,
                symbolShape: 'circle',
                symbolSpacing: 45,
                itemTextColor: '#212121', 
              },
            ]}
            role="application"
            ariaLabel="Bar chart comparing income, expenses, and debts"
          />
        </div>
      </div>
    </div>
  </div>
);

export default IncomeVsExpenses;
