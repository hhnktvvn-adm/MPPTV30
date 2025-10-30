import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { HistoricalDataPoint } from '../types';

interface DailyChargingSummaryChartProps {
  data: HistoricalDataPoint[];
}

// Cập nhật hàm xử lý để sử dụng khung giờ làm nhãn
const processDataForSummary = (data: HistoricalDataPoint[]) => {
    const periods: { [key: string]: { voltageSum: number, currentSum: number, count: number } } = {
        '0-6h': { voltageSum: 0, currentSum: 0, count: 0 },
        '6-12h': { voltageSum: 0, currentSum: 0, count: 0 },
        '12-18h': { voltageSum: 0, currentSum: 0, count: 0 },
        '18-24h': { voltageSum: 0, currentSum: 0, count: 0 },
    };

    data.forEach(point => {
        const hour = new Date(point.time).getHours();
        let periodKey: string | null = null;
        if (hour >= 0 && hour < 6) periodKey = '0-6h';
        else if (hour >= 6 && hour < 12) periodKey = '6-12h';
        else if (hour >= 12 && hour < 18) periodKey = '12-18h';
        else if (hour >= 18 && hour < 24) periodKey = '18-24h';
        
        if (periodKey) {
            periods[periodKey].voltageSum += point.batteryVoltage;
            periods[periodKey].currentSum += point.batteryCurrent;
            periods[periodKey].count++;
        }
    });

    return Object.entries(periods).map(([name, values]) => ({
        name: name, // Sử dụng trực tiếp khung giờ làm tên cho trục X
        'Điện áp (V)': values.count > 0 ? parseFloat((values.voltageSum / values.count).toFixed(2)) : 0,
        'Dòng sạc (A)': values.count > 0 ? parseFloat((values.currentSum / values.count).toFixed(2)) : 0,
    }));
};

const CustomTooltip: React.FC<any> = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white/80 backdrop-blur-sm p-3 rounded-md border border-gray-300">
          <p className="label text-gray-600 font-bold">{`Khung giờ: ${label}`}</p>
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

export const DailyChargingSummaryChart: React.FC<DailyChargingSummaryChartProps> = ({ data }) => {
  const chartDate = data.length > 0 ? data[data.length - 1].time : new Date();
  const chartTitle = `Theo khung giờ ngày: ${chartDate.toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit' })}`;

  const processedData = processDataForSummary(data);

  return (
    <div className="bg-white p-2 sm:p-3 rounded-xl shadow-md h-56 sm:h-60 border border-gray-200">
        <h3 className="text-md font-semibold text-gray-800 mb-2">{chartTitle}</h3>
        <ResponsiveContainer width="100%" height="95%">
            <BarChart
                data={processedData}
                margin={{ 
                    top: 15, 
                    right: 5,
                    left: -25,
                    bottom: 0
                }}
            >
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis 
                    dataKey="name" 
                    stroke="#6b7280" 
                    tick={{ fontSize: 11 }}
                />
                <YAxis yAxisId="left" orientation="left" stroke="#4ade80" tick={{ fontSize: 10 }} unit="V" domain={[24, 30]} allowDecimals={false}/>
                <YAxis yAxisId="right" orientation="right" stroke="#facc15" tick={{ fontSize: 10 }} unit="A" domain={[0, 'dataMax + 5']} allowDecimals={false}/>
                <Tooltip content={<CustomTooltip />} />
                <Legend wrapperStyle={{ fontSize: "11px", paddingTop: "0px" }} iconSize={8} verticalAlign="top" align="right" />
                <Bar yAxisId="left" dataKey="Điện áp (V)" fill="#4ade80" name="TB Điện áp" unit="V" barSize={20} />
                <Bar yAxisId="right" dataKey="Dòng sạc (A)" fill="#facc15" name="TB Dòng sạc" unit="A" barSize={20} />
            </BarChart>
        </ResponsiveContainer>
    </div>
  );
};