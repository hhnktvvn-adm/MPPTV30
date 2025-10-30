import React from 'react';
import { MonthlyDataPoint } from '../types';

interface MonthlyDataTableProps {
    data: MonthlyDataPoint[];
}

export const MonthlyDataTable: React.FC<MonthlyDataTableProps> = ({ data }) => {
    return (
        <div className="h-80 overflow-y-auto">
            <table className="w-full text-sm text-left text-gray-600">
                <thead className="text-xs text-gray-500 uppercase bg-gray-50 sticky top-0">
                    <tr>
                        <th scope="col" className="px-6 py-3">
                            Ngày
                        </th>
                        <th scope="col" className="px-6 py-3 text-right">
                            Sản lượng (kWh)
                        </th>
                    </tr>
                </thead>
                <tbody>
                    {data.map((item) => (
                        <tr key={item.day} className="border-b border-gray-200 hover:bg-gray-50">
                            <td className="px-6 py-4 font-medium text-gray-900">
                                Ngày {item.day}
                            </td>
                            <td className="px-6 py-4 text-right">
                                {item.energy.toFixed(2)}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};