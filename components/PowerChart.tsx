import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { HistoricalDataPoint } from '../types';

interface PowerChartProps {
  data: HistoricalDataPoint[];
}

const CustomTooltip: React.FC<any> = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      const date = new Date(label);
      return (
        <div className="bg-white/80 backdrop-blur-sm p-3 rounded-md border border-gray-300">
          <p className="label text-gray-600">{`${date.toLocaleDateString('vi-VN')}, ${date.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })}`}</p>
          <p className="intro text-cyan-500 font-bold">{`Công suất : ${payload[0].value} W`}</p>
        </div>
      );
    }
    return null;
};

const formatXAxisTick = (tickItem: number) => {
    return new Date(tickItem).toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
}


export const PowerChart: React.FC<PowerChartProps> = ({ data }) => {
  const chartDate = data.length > 0 ? data[data.length - 1].time : new Date();
  const chartTitle = `Sản lượng ngày: ${chartDate.toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' })}`;

  return (
    <div className="bg-white p-2 sm:p-3 rounded-xl shadow-md h-64 sm:h-72 border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-800 mb-2">{chartTitle}</h3>
        <ResponsiveContainer width="100%" height="95%">
            <AreaChart
                data={data}
                margin={{
                    top: 5,
                    right: 10,
                    left: -15,
                    bottom: 0,
                }}
            >
                <defs>
                  <linearGradient id="colorPower" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#22d3ee" stopOpacity={0.6}/>
                    <stop offset="95%" stopColor="#22d3ee" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis 
                    dataKey="time" 
                    type="number"
                    scale="time"
                    domain={['dataMin', 'dataMax']}
                    stroke="#6b7280" 
                    tick={{ fontSize: 11 }}
                    tickFormatter={formatXAxisTick}
                    />
                <YAxis stroke="#6b7280" tick={{ fontSize: 11 }} unit=" W" domain={[0, 1200]} />
                <Tooltip content={<CustomTooltip />} />
                <Area type="monotone" dataKey="power" name="Công suất" stroke="#22d3ee" strokeWidth={2} fillOpacity={1} fill="url(#colorPower)" activeDot={{ r: 6, fill: '#06b6d4', stroke: '#67e8f9' }}/>
            </AreaChart>
        </ResponsiveContainer>
    </div>
  );
};