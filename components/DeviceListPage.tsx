import React, { useState, useEffect } from 'react';
import { Device, User } from '../types';

interface DeviceListPageProps {
  currentUser: User;
  onSelectDevice: (device: Device) => void;
  onLogout: () => void;
}

export const DeviceListPage: React.FC<DeviceListPageProps> = ({ currentUser, onSelectDevice, onLogout }) => {
  const [devices, setDevices] = useState<Device[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [newDeviceName, setNewDeviceName] = useState('');
  const [newDeviceToken, setNewDeviceToken] = useState('');
  const [editIndex, setEditIndex] = useState<number | null>(null);

  // Khóa lưu trữ dành riêng cho người dùng
  const storageKey = `mppt_devices_${currentUser.username}`;

  useEffect(() => {
    try {
      const savedDevices = localStorage.getItem(storageKey);
      if (savedDevices) {
        setDevices(JSON.parse(savedDevices));
      } else {
        setDevices([]);
      }
    } catch (error) {
      console.error("Không thể tải thiết bị từ localStorage", error);
      setDevices([]);
    }
  }, [storageKey]);

  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(devices));
    } catch (error) {
      console.error("Không thể lưu thiết bị vào localStorage", error);
    }
  }, [devices, storageKey]);

  const handleAddOrUpdateDevice = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDeviceName || !newDeviceToken) {
      alert('Vui lòng nhập đầy đủ Tên thiết bị và Auth Token.');
      return;
    }

    const newDevice: Device = {
      id: editIndex !== null ? devices[editIndex].id : Date.now().toString(),
      name: newDeviceName,
      token: newDeviceToken,
    };

    if (editIndex !== null) {
      const updatedDevices = [...devices];
      updatedDevices[editIndex] = newDevice;
      setDevices(updatedDevices);
    } else {
      setDevices([...devices, newDevice]);
    }

    resetForm();
  };

  const handleEdit = (index: number) => {
    setEditIndex(index);
    setNewDeviceName(devices[index].name);
    setNewDeviceToken(devices[index].token);
    setShowForm(true);
  };
  
  const handleDelete = (index: number) => {
    if (window.confirm(`Bạn có chắc chắn muốn xóa thiết bị "${devices[index].name}" không?`)) {
        const updatedDevices = devices.filter((_, i) => i !== index);
        setDevices(updatedDevices);
    }
  };

  const resetForm = () => {
    setNewDeviceName('');
    setNewDeviceToken('');
    setEditIndex(null);
    setShowForm(false);
  };

  return (
    <div className="min-h-screen bg-gray-100 text-gray-800 flex flex-col items-center p-2 sm:p-4">
      <div className="w-full max-w-2xl">
        <header className="text-center mb-8 relative">
          <h1 className="text-3xl sm:text-4xl font-bold text-blue-600">MPPT Controler VN</h1>
          <p className="text-gray-500 mt-2">Chào mừng, <span className="font-bold text-gray-800">{currentUser.username}</span>!</p>
          <button 
            onClick={onLogout} 
            className="absolute top-0 right-0 bg-gray-200 hover:bg-red-500 hover:text-white text-gray-700 font-bold py-2 px-4 rounded-md transition duration-300 text-sm">
            Đăng xuất
          </button>
        </header>
        
        <div className="bg-white p-4 sm:p-6 rounded-xl shadow-md border border-gray-200">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl sm:text-2xl font-semibold">Danh sách Thiết bị</h2>
            {!showForm && (
               <button onClick={() => { setShowForm(true); setEditIndex(null); }} className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-md transition duration-300 whitespace-nowrap">
                Thêm
              </button>
            )}
          </div>

          {showForm && (
            <form onSubmit={handleAddOrUpdateDevice} className="space-y-4 mb-6 bg-gray-50 p-4 rounded-lg border border-gray-200">
              <h3 className="text-xl font-semibold">{editIndex !== null ? 'Chỉnh sửa Thiết bị' : 'Thêm Thiết bị Mới'}</h3>
              <div>
                <label htmlFor="deviceName" className="block text-sm font-medium text-gray-600 mb-1">Tên Thiết bị</label>
                <input type="text" id="deviceName" value={newDeviceName} onChange={(e) => setNewDeviceName(e.target.value)}
                  className="w-full bg-white border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="VD: MPPT Nhà kho" />
              </div>
              <div>
                <label htmlFor="deviceToken" className="block text-sm font-medium text-gray-600 mb-1">Blynk Auth Token</label>
                <input type="text" id="deviceToken" value={newDeviceToken} onChange={(e) => setNewDeviceToken(e.target.value)}
                  className="w-full bg-white border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Nhập Auth Token từ ứng dụng Blynk" />
              </div>
              <div className="flex justify-end space-x-3">
                 <button type="button" onClick={resetForm} className="bg-gray-500 hover:bg-gray-600 text-white font-bold py-2 px-4 rounded-md transition duration-300">Hủy</button>
                 <button type="submit" className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-md transition duration-300">{editIndex !== null ? 'Cập nhật' : 'Lưu'}</button>
              </div>
            </form>
          )}
          
          <div className="space-y-3">
            {devices.length > 0 ? (
              devices.map((device, index) => (
                <div key={device.id} className="bg-gray-50 p-4 rounded-lg flex flex-col sm:flex-row sm:justify-between sm:items-center hover:bg-gray-100 transition duration-300 space-y-3 sm:space-y-0 border border-gray-200">
                  <div className="w-full sm:w-auto">
                    <p className="font-bold text-lg">{device.name}</p>
                    <p className="text-xs text-gray-500 truncate max-w-full sm:max-w-xs">Token: {device.token}</p>
                  </div>
                  <div className="flex items-center space-x-2 self-end sm:self-center">
                    <button onClick={() => onSelectDevice(device)} className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-md transition duration-300">Giám sát</button>
                    <button onClick={() => handleEdit(index)} className="text-gray-500 hover:text-gray-800 p-2 rounded-md"><svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path d="M17.414 2.586a2 2 0 00-2.828 0L7 10.172V13h2.828l7.586-7.586a2 2 0 000-2.828z" /><path fillRule="evenodd" d="M2 6a2 2 0 012-2h4a1 1 0 010 2H4v10h10v-4a1 1 0 112 0v4a2 2 0 01-2 2H4a2 2 0 01-2-2V6z" clipRule="evenodd" /></svg></button>
                    <button onClick={() => handleDelete(index)} className="text-gray-500 hover:text-red-500 p-2 rounded-md"><svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm4 0a1 1 0 012 0v6a1 1 0 11-2 0V8z" clipRule="evenodd" /></svg></button>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-8 px-4 border-2 border-dashed border-gray-300 rounded-lg">
                <p className="text-gray-500">Chưa có thiết bị nào.</p>
                <p className="text-gray-400 text-sm">Nhấn "Thêm Thiết bị" để bắt đầu.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};