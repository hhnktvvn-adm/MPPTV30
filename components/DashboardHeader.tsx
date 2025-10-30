import React, { useState, useRef, useEffect } from 'react';

interface DashboardHeaderProps {
    onSwitchDevice: () => void;
    onLogout: () => void;
}

const DotsVerticalIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
    </svg>
);

export const DashboardHeader: React.FC<DashboardHeaderProps> = ({ onSwitchDevice, onLogout }) => {
    const [menuOpen, setMenuOpen] = useState(false);
    const menuRef = useRef<HTMLDivElement>(null);

    const handleNotifications = () => {
        alert('Tính năng thông báo đang được phát triển!');
        setMenuOpen(false);
    };

    // Đóng menu khi nhấp ra ngoài
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
                setMenuOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [menuRef]);

    return (
        <header className="relative flex justify-center items-center mb-4 py-2">
            <h1 className="text-2xl sm:text-3xl font-bold text-blue-600 text-center">
                MPPT Controler VN
            </h1>
            <div className="absolute right-0 top-1/2 transform -translate-y-1/2" ref={menuRef}>
                <button
                    onClick={() => setMenuOpen(!menuOpen)}
                    className="p-2 rounded-full hover:bg-gray-200 transition duration-300"
                    aria-label="Tùy chọn"
                    aria-haspopup="true"
                    aria-expanded={menuOpen}
                >
                    <DotsVerticalIcon />
                </button>
                {menuOpen && (
                    <div className="absolute right-0 mt-2 w-56 bg-white rounded-md shadow-lg z-20 border border-gray-200">
                        <ul className="py-1 text-gray-700">
                            <li>
                                <button
                                    onClick={() => { onSwitchDevice(); setMenuOpen(false); }}
                                    className="w-full text-left px-4 py-2 text-sm hover:bg-gray-100"
                                >
                                    Chuyển đổi thiết bị
                                </button>
                            </li>
                            <li>
                                <button
                                    onClick={handleNotifications}
                                    className="w-full text-left px-4 py-2 text-sm hover:bg-gray-100"
                                >
                                    Thông báo
                                </button>
                            </li>
                            <li>
                                <hr className="border-gray-200 my-1" />
                            </li>
                            <li>
                                <button
                                    onClick={() => { onLogout(); setMenuOpen(false); }}
                                    className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100"
                                >
                                    Đăng xuất
                                </button>
                            </li>
                        </ul>
                    </div>
                )}
            </div>
        </header>
    );
};