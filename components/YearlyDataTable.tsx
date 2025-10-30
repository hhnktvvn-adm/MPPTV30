import React from 'react';
import { YearlyDataPoint } from '../types';

interface YearlyDataTableProps {
    data: YearlyDataPoint[];
}

export const YearlyDataTable: React.FC<YearlyDataTableProps> = ({ data }) => {
    return (
        <div className="h-80 overflow-y-auto">
            <table className="w-full text-sm text-left text-gray-600">
                <thead className="text-xs text-gray-500 uppercase bg-gray-50 sticky top-0">
                    <tr>
                        <th scope="col" className="px-6 py-3">
                            Tháng
                        </th>
                        <th scope="col" className="px-6 py-3 text-right">
                            Tổng sản lượng (kWh)
                        </th>
                    </tr>
                </thead>
                <tbody>
                    {data.map((item) => (
                        <tr key={item.month} className="border-b border-gray-200 hover:bg-gray-50">
                            <td className="px-6 py-4 font-medium text-gray-900">
                                {item.month}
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