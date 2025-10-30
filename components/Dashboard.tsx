import React, { useState, useEffect, useCallback } from 'react';
import { GaugeCard } from './GaugeCard';
import { InfoCard } from './InfoCard';
import { PowerChart } from './PowerChart';
import { MonthlyDataTable } from './MonthlyDataTable';
import { YearlyDataTable } from './YearlyDataTable';
import { MpptData, HistoricalDataPoint, MonthlyDataPoint, YearlyDataPoint, Device } from '../types';
import { fetchLatestDataFromBlynk } from '../services/blynkService';
import { fetchHistoricalData, fetchMonthlyData, fetchYearlyData } from '../services/mpptService';
import { DailyChargingSummaryChart } from './DailyChargingSummaryChart';
import { MonthlyChargingSummaryChart } from './MonthlyChargingSummaryChart';
import { YearlyChargingSummaryChart } from './YearlyChargingSummaryChart';
import { DashboardHeader } from './DashboardHeader'; 

interface DashboardProps {
    device: Device;
    onBack: () => void;
    onLogout: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ device, onBack, onLogout }) => {
    const [latestData, setLatestData] = useState<MpptData | null>(null);
    const [historicalData, setHistoricalData] = useState<HistoricalDataPoint[]>([]);
    const [monthlyData, setMonthlyData] = useState<MonthlyDataPoint[]>([]);
    const [yearlyData, setYearlyData] = useState<YearlyDataPoint[]>([]);
    
    const [activeProductionTab, setActiveProductionTab] = useState<'day' | 'month' | 'year'>('day');
    const [activeChargingTab, setActiveChargingTab] = useState<'day' | 'month' | 'year'>('day');

    const [error, setError] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    const fetchData = useCallback(async () => {
        try {
            const data = await fetchLatestDataFromBlynk(device.token);
            setLatestData(data);
            setError(null);
        } catch (err: any) {
            setError(err.message || 'Không thể lấy dữ liệu. Kiểm tra lại Auth Token hoặc kết nối mạng.');
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    }, [device.token]);

    useEffect(() => {
        setIsLoading(true);
        fetchData();
        
        fetchHistoricalData().then(setHistoricalData);
        fetchMonthlyData().then(setMonthlyData);
        fetchYearlyData().then(setYearlyData);

        const interval = setInterval(fetchData, 5000);

        return () => clearInterval(interval);
    }, [fetchData]);

    const getStatusInfo = (data: MpptData | null) => {
        if (!data) return { text: 'Đang tải...', status: -1 };
        switch (data.deviceStatus) {
            case 2: return { text: 'Đang sạc', status: 2 };
            case 1: return { text: 'Trực tuyến', status: 1 };
            default: return { text: 'Ngoại tuyến', status: 0 };
        }
    };
    
    const statusInfo = getStatusInfo(latestData);

    const renderProductionTabContent = () => {
        switch (activeProductionTab) {
            case 'day': return <PowerChart data={historicalData} />;
            case 'month': return <MonthlyDataTable data={monthlyData} />;
            case 'year': return <YearlyDataTable data={yearlyData} />;
            default: return null;
        }
    };

    const renderChargingTabContent = () => {
        switch (activeChargingTab) {
            case 'day': return <DailyChargingSummaryChart data={historicalData} />;
            case 'month': return <MonthlyChargingSummaryChart data={monthlyData} />;
            case 'year': return <YearlyChargingSummaryChart data={yearlyData} />;
            default: return null;
        }
    };

    return (
        <div className="min-h-screen bg-gray-100 p-2 sm:p-4 text-gray-800">
            <div className="container mx-auto max-w-4xl">
                <DashboardHeader onSwitchDevice={onBack} onLogout={onLogout} />
                
                <div className="bg-white p-3 rounded-xl shadow-md border border-gray-200 mb-6">
                    <h2 className="text-xl font-semibold text-center text-gray-800">Giám sát: {device.name}</h2>
                </div>

                {error && <div className="bg-red-100 text-red-700 p-4 rounded-lg mb-6 text-center">{error}</div>}
                
                {isLoading && !latestData && <div className="text-center py-10 text-gray-500">Đang kết nối tới thiết bị...</div>}
                
                {latestData && (
                    <div className="space-y-6 mb-8">
                        {/* Hàng 1: Trạng thái & Nhiệt độ */}
                        <div className="grid grid-cols-2 gap-4 sm:gap-6">
                            <InfoCard title="Trạng Thái" deviceStatus={statusInfo.status} statusText={statusInfo.text} />
                            <InfoCard title="Nhiệt Độ" value={latestData.temperature} unit="°C" />
                        </div>
                       
                        {/* Hàng 2: PV Input */}
                        <div className="grid grid-cols-2 gap-4 sm:gap-6">
                            <GaugeCard title="Điện Áp PV" value={latestData.panelVoltage} min={15} max={63} unit="V" color="text-yellow-400" />
                            <GaugeCard title="Dòng Điện PV" value={latestData.panelCurrent} max={35} unit="A" color="text-orange-400" />
                        </div>
                       
                        {/* Hàng 3: Công suất & Thông số sạc */}
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-6">
                            <div className="col-span-2 sm:col-span-1">
                                <GaugeCard title="Công Suất" value={latestData.panelPower} max={1200} unit="W" color="text-cyan-400" />
                            </div>
                            <div className="col-span-2 sm:col-span-2 grid grid-cols-2 gap-4 sm:gap-6 content-center">
                                <InfoCard title="Điện Áp Sạc" value={latestData.batteryVoltage} unit="V" />
                                <InfoCard title="Dòng Sạc" value={latestData.batteryCurrent} unit="A" />
                            </div>
                        </div>
                    </div>
                )}

                {/* Khu vực Sản lượng */}
                <div className="bg-white p-2 sm:p-4 rounded-xl shadow-md border border-gray-200 mb-6">
                    <h3 className="text-lg font-semibold text-gray-800 mb-2 ml-2">Sản lượng</h3>
                    <div className="flex border-b border-gray-200 mb-4">
                        <button onClick={() => setActiveProductionTab('day')} className={`py-2 px-4 font-semibold transition ${activeProductionTab === 'day' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500 hover:text-gray-800'}`}>Ngày</button>
                        <button onClick={() => setActiveProductionTab('month')} className={`py-2 px-4 font-semibold transition ${activeProductionTab === 'month' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500 hover:text-gray-800'}`}>Tháng</button>
                        <button onClick={() => setActiveProductionTab('year')} className={`py-2 px-4 font-semibold transition ${activeProductionTab === 'year' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500 hover:text-gray-800'}`}>Năm</button>
                    </div>
                    <div>{renderProductionTabContent()}</div>
                </div>
                
                {/* Khu vực Tổng quan Sạc */}
                <div className="bg-white p-2 sm:p-4 rounded-xl shadow-md border border-gray-200">
                    <h3 className="text-lg font-semibold text-gray-800 mb-2 ml-2">Tổng quan Sạc</h3>
                    <div className="flex border-b border-gray-200 mb-4">
                        <button onClick={() => setActiveChargingTab('day')} className={`py-2 px-4 font-semibold transition ${activeChargingTab === 'day' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500 hover:text-gray-800'}`}>Ngày</button>
                        <button onClick={() => setActiveChargingTab('month')} className={`py-2 px-4 font-semibold transition ${activeChargingTab === 'month' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500 hover:text-gray-800'}`}>Tháng</button>
                        <button onClick={() => setActiveChargingTab('year')} className={`py-2 px-4 font-semibold transition ${activeChargingTab === 'year' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500 hover:text-gray-800'}`}>Năm</button>
                    </div>
                    <div>{renderChargingTabContent()}</div>
                </div>

            </div>
        </div>
    );
};