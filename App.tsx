import React, { useState, useEffect } from 'react';
import { DeviceListPage } from './components/DeviceListPage';
import { Dashboard } from './components/Dashboard';
import LoginPage from './components/LoginPage';
import { Device, User } from './types';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [selectedDevice, setSelectedDevice] = useState<Device | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Kiểm tra người dùng đã đăng nhập trong localStorage
    try {
      const savedUser = localStorage.getItem('mppt_currentUser');
      if (savedUser) {
        setCurrentUser(JSON.parse(savedUser));
      }
    } catch (e) {
      console.error("Không thể phân tích dữ liệu người dùng từ localStorage", e);
    }
    setIsLoading(false);
  }, []);

  const handleLogin = (user: User) => {
    localStorage.setItem('mppt_currentUser', JSON.stringify(user));
    setCurrentUser(user);
  };

  const handleLogout = () => {
    localStorage.removeItem('mppt_currentUser');
    setCurrentUser(null);
    setSelectedDevice(null);
  };

  const handleSelectDevice = (device: Device) => {
    setSelectedDevice(device);
  };

  const handleBackToDeviceList = () => {
    setSelectedDevice(null);
  };
  
  const renderPage = () => {
      if (isLoading) {
        return <div className="min-h-screen bg-gray-100 flex items-center justify-center text-gray-800">Đang tải...</div>;
      }

      if (!currentUser) {
        return <LoginPage onLogin={handleLogin} />;
      }
      
      if (!selectedDevice) {
        return <DeviceListPage currentUser={currentUser} onSelectDevice={handleSelectDevice} onLogout={handleLogout} />;
      }

      return <Dashboard device={selectedDevice} onBack={handleBackToDeviceList} onLogout={handleLogout} />;
  }

  return (
    <>
      {renderPage()}
      <footer className="fixed bottom-2 right-3 text-xs text-gray-500 font-mono text-right z-50">
        <span>Namiot99</span>
        <span className="block sm:inline sm:ml-2">Phiên bản V3.0</span>
        <a href="mailto:hhnktv.vn@gmail.com" className="block mt-1 text-gray-600 hover:text-blue-600 transition">hhnktv.vn@gmail.com</a>
      </footer>
    </>
  );
};

export default App;