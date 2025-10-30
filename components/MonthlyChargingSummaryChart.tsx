import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { MonthlyDataPoint } from '../types';

interface MonthlyChargingSummaryChartProps {
  data: MonthlyDataPoint[];
}

const CustomTooltip: React.FC<any> = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white/80 backdrop-blur-sm p-3 rounded-md border border-gray-300">
          <p className="label text-gray-600 font-bold">{`Ngày ${label}`}</p>
          {payload.map((pld: any) => (
             <p key={pld.dataKey} style={{ color: pld.fill }}>
                {`TB ${pld.name.split(' ')[1]}: ${pld.value} ${pld.unit || ''}`}
             </p>
          ))}
        </div>
      );
    }
    return null;
};

export const MonthlyChargingSummaryChart: React.FC<MonthlyChargingSummaryChartProps> = ({ data }) => {
  const chartTitle = `Theo từng ngày trong tháng`;
  
  const processedData = data.map(item => ({
      name: item.day,
      'Điện áp (V)': item.avgVoltage,
      'Dòng sạc (A)': item.avgCurrent,
  }));

  return (
    <div className="bg-white p-2 sm:p-3 rounded-xl shadow-md h-56 sm:h-60 border border-gray-200">
        <h3 className="text-md font-semibold text-gray-800 mb-2">{chartTitle}</h3>
        <ResponsiveContainer width="100%" height="95%">
            <BarChart
                data={processedData}
                margin={{ top: 15, right: 5, left: -25, bottom: 0 }}
            >
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis 
                    dataKey="name" 
                    stroke="#6b7280" 
                    tick={{ fontSize: 11 }}
                    unit=""
                />
                <YAxis yAxisId="left" orientation="left" stroke="#4ade80" tick={{ fontSize: 10 }} unit="V" domain={[24, 30]} allowDecimals={false}/>
                <YAxis yAxisId="right" orientation="right" stroke="#facc15" tick={{ fontSize: 10 }} unit="A" domain={[0, 'dataMax + 5']} allowDecimals={false}/>
                <Tooltip content={<CustomTooltip />} />
                <Legend wrapperStyle={{ fontSize: "11px" }} iconSize={8} verticalAlign="top" align="right" />
                <Bar yAxisId="left" dataKey="Điện áp (V)" fill="#4ade80" name="TB Điện áp" unit="V" barSize={10} />
                <Bar yAxisId="right" dataKey="Dòng sạc (A)" fill="#facc15" name="TB Dòng sạc" unit="A" barSize={10} />
            </BarChart>
        </ResponsiveContainer>
    </div>
  );
};