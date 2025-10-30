import React, { useState } from 'react';
// Fix: Import the newly added User type.
import { User } from '../types';

interface LoginPageProps {
  onLogin: (user: User) => void;
}

const SolarLogo = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 65" className="h-24 w-auto mx-auto">
        <defs>
            <linearGradient id="sunGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#FDB813" />
                <stop offset="100%" stopColor="#F97708" />
            </linearGradient>
            <linearGradient id="panelGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#22d3ee" />
                <stop offset="100%" stopColor="#00AEEF" />
            </linearGradient>
        </defs>

        {/* Sun */}
        <g transform="translate(60, 45)">
            {/* Sun Rays - longer */}
            <g fill="#FDB813">
                <path transform="rotate(0) translate(0, -29)" d="M 0 0 L 2 -7 L -2 -7 Z" />
                <path transform="rotate(-45) translate(0, -28)" d="M 0 0 L 2 -6 L -2 -6 Z" />
                <path transform="rotate(45) translate(0, -28)" d="M 0 0 L 2 -6 L -2 -6 Z" />
                <path transform="rotate(-90) translate(0, -28)" d="M 0 0 L 2 -6 L -2 -6 Z" />
                <path transform="rotate(90) translate(0, -28)" d="M 0 0 L 2 -6 L -2 -6 Z" />
            </g>
             {/* Sun Rays - shorter */}
            <g fill="#FDB813">
                 <path transform="rotate(-22.5) translate(0, -28)" d="M 0 0 L 1.5 -4 L -1.5 -4 Z" />
                 <path transform="rotate(22.5) translate(0, -28)" d="M 0 0 L 1.5 -4 L -1.5 -4 Z" />
                 <path transform="rotate(-67.5) translate(0, -28)" d="M 0 0 L 1.5 -4 L -1.5 -4 Z" />
                 <path transform="rotate(67.5) translate(0, -28)" d="M 0 0 L 1.5 -4 L -1.5 -4 Z" />
            </g>
            {/* Sun Body */}
            <path d="M -25 0 A 25 25 0 0 1 25 0 Z" fill="url(#sunGradient)" />
        </g>

        {/* Solar Panel */}
        <g transform="translate(0, 3)">
            <g transform="translate(60, 45)">
                <path d="M -50 0 C -25 15, 25 15, 50 0 L 45 0 C 25 10, -25 10, -45 0 Z" fill="url(#panelGradient)" />
                <g stroke="white" strokeWidth="1" strokeOpacity="0.7">
                    {/* Vertical lines */}
                    {[...Array(7)].map((_, i) => (
                         <path key={i} d={`M ${-37.5 + i * 12.5} 1 L ${-35 + i * 12.5} 6.5`} />
                    ))}
                    {/* Horizontal lines */}
                    <path d="M -48 3 C -20 7, 20 7, 48 3" fill="none" />
                    <path d="M -44 6 C -15 9.5, 15 9.5, 44 6" fill="none" />
                </g>
            </g>
            {/* Horizon line */}
            <path d="M 5 45 C 30 55, 90 55, 115 45" fill="none" stroke="#00AEEF" strokeWidth="2" strokeLinecap="round"/>
        </g>
    </svg>
);


const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
  const [view, setView] = useState<'login' | 'register' | 'forgot'>('login');
  
  // Form fields
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [securityCode, setSecurityCode] = useState('');

  // General state
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Password recovery state
  const [forgotStep, setForgotStep] = useState<'enterUser' | 'enterCode' | 'resetPassword'>('enterUser');
  const [userForRecovery, setUserForRecovery] = useState<User | null>(null);
  
  const clearFormState = () => {
    setUsername('');
    setPassword('');
    setConfirmPassword('');
    setSecurityCode('');
    setError('');
    setSuccess('');
    setUserForRecovery(null);
    setForgotStep('enterUser');
  };

  const switchView = (newView: 'login' | 'register' | 'forgot') => {
    clearFormState();
    setView(newView);
  };

  const getUsers = (): User[] => {
    try {
      const users = localStorage.getItem('mppt_users');
      return users ? JSON.parse(users) : [];
    } catch (e) { return []; }
  };
  
  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    if (!username || !password) {
      setError('Vui lòng nhập đầy đủ Tên đăng nhập và Mật khẩu.');
      return;
    }
    const users = getUsers();
    const user = users.find(u => u.username === username);
    if (user && user.password === password) {
      onLogin(user);
    } else {
      setError('Sai tên đăng nhập hoặc mật khẩu.');
    }
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!username || !password || !confirmPassword || !securityCode) {
      setError('Vui lòng nhập đầy đủ thông tin.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Mật khẩu và xác nhận mật khẩu không khớp.');
      return;
    }
    if (!/^\d{4}$/.test(securityCode)) {
      setError('Mã khôi phục phải là 4 chữ số.');
      return;
    }

    const users = getUsers();
    if (users.some(u => u.username === username)) {
      setError('Tên đăng nhập này đã tồn tại.');
      return;
    }
    
    const newUser: User = { username, password, securityCode };
    users.push(newUser);
    try {
      localStorage.setItem('mppt_users', JSON.stringify(users));
      setSuccess('Đăng ký thành công! Vui lòng đăng nhập.');
      switchView('login');
    } catch (err) {
      setError('Không thể lưu người dùng. Vui lòng thử lại.');
    }
  };
  
  const handleForgotPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    // Step 1: Find user by username
    if (forgotStep === 'enterUser') {
      if (!username) {
        setError('Vui lòng nhập tên đăng nhập.');
        return;
      }
      const users = getUsers();
      const user = users.find(u => u.username === username);
      if (user) {
        setUserForRecovery(user);
        setForgotStep('enterCode');
      } else {
        setError('Tên đăng nhập không tồn tại.');
      }
      return;
    }
    
    // Step 2: Verify security code
    if (forgotStep === 'enterCode') {
      if (!userForRecovery || !securityCode) {
         setError('Đã xảy ra lỗi. Vui lòng thử lại.');
         return;
      }
      if (securityCode === userForRecovery.securityCode) {
         setForgotStep('resetPassword');
      } else {
        setError('Mã khôi phục không chính xác.');
      }
      return;
    }
    
    // Step 3: Reset password
    if (forgotStep === 'resetPassword') {
        if (!password || !confirmPassword) {
            setError('Vui lòng nhập mật khẩu mới.');
            return;
        }
        if (password !== confirmPassword) {
            setError('Mật khẩu và xác nhận mật khẩu không khớp.');
            return;
        }
        const users = getUsers();
        const userIndex = users.findIndex(u => u.username === userForRecovery?.username);
        if (userIndex > -1) {
            users[userIndex].password = password;
            localStorage.setItem('mppt_users', JSON.stringify(users));
            setSuccess('Đặt lại mật khẩu thành công! Vui lòng đăng nhập.');
            switchView('login');
        } else {
            setError('Không tìm thấy người dùng để cập nhật.');
        }
    }
  };

  const renderLogin = () => (
    <>
      <form onSubmit={handleLoginSubmit} className="bg-white p-6 rounded-xl shadow-md border border-gray-200 space-y-4">
        <div>
          <label htmlFor="username" className="block text-sm font-medium text-gray-600 mb-1">Tên đăng nhập</label>
          <input type="text" id="username" value={username} onChange={(e) => setUsername(e.target.value)}
            className="w-full bg-gray-50 border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-800"
            placeholder="Nhập tên đăng nhập của bạn" />
        </div>
        <div>
          <label htmlFor="password"className="block text-sm font-medium text-gray-600 mb-1">Mật khẩu</label>
          <input type="password" id="password" value={password} onChange={(e) => setPassword(e.target.value)}
            className="w-full bg-gray-50 border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-800"
            placeholder="Nhập mật khẩu" />
        </div>
        <div className="text-right text-sm">
            <button type="button" onClick={() => switchView('forgot')} className="text-gray-500 hover:text-blue-600">Quên mật khẩu?</button>
        </div>
        <div className="space-y-3 pt-2">
          <button type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg text-lg transition duration-300 ease-in-out transform hover:scale-105 shadow-lg shadow-blue-500/20">
            Đăng nhập
          </button>
        </div>
      </form>
      <div className="text-center mt-6">
        <button onClick={() => switchView('register')} className="text-sm text-gray-500 hover:text-blue-600 transition">
          Chưa có tài khoản? Đăng ký
        </button>
      </div>
    </>
  );
  
  const renderRegister = () => (
    <>
      <form onSubmit={handleRegisterSubmit} className="bg-white p-6 rounded-xl shadow-md border border-gray-200 space-y-4">
        <div>
            <label htmlFor="username_reg" className="block text-sm font-medium text-gray-600 mb-1">Tên đăng nhập</label>
            <input type="text" id="username_reg" value={username} onChange={(e) => setUsername(e.target.value)}
                className="w-full bg-gray-50 border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-800" />
        </div>
        <div>
            <label htmlFor="password_reg" className="block text-sm font-medium text-gray-600 mb-1">Mật khẩu</label>
            <input type="password" id="password_reg" value={password} onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-gray-50 border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-800" />
        </div>
        <div>
            <label htmlFor="confirm_password_reg" className="block text-sm font-medium text-gray-600 mb-1">Xác nhận Mật khẩu</label>
            <input type="password" id="confirm_password_reg" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full bg-gray-50 border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-800" />
        </div>
        <div>
            <label htmlFor="security_code_reg" className="block text-sm font-medium text-gray-600 mb-1">Mã khôi phục (4 chữ số)</label>
            <input type="text" id="security_code_reg" value={securityCode} onChange={(e) => setSecurityCode(e.target.value)}
                className="w-full bg-gray-50 border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-800" placeholder="VD: 1234" maxLength={4} />
            <p className="text-xs text-gray-500 mt-1">Lưu lại mã này để khôi phục mật khẩu khi cần.</p>
        </div>
        <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg text-lg transition duration-300 ease-in-out transform hover:scale-105 shadow-lg shadow-blue-500/20">
            Đăng ký
        </button>
      </form>
      <div className="text-center mt-6">
        <button onClick={() => switchView('login')} className="text-sm text-gray-500 hover:text-blue-600 transition">
          Đã có tài khoản? Đăng nhập ngay
        </button>
      </div>
    </>
  );

  const renderForgotPassword = () => (
     <>
      <form onSubmit={handleForgotPassword} className="bg-white p-6 rounded-xl shadow-md border border-gray-200 space-y-4">
        {forgotStep === 'enterUser' && (
             <div>
                <label htmlFor="username_forgot" className="block text-sm font-medium text-gray-600 mb-1">Tên đăng nhập</label>
                <input type="text" id="username_forgot" value={username} onChange={(e) => setUsername(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-800" />
            </div>
        )}
        {forgotStep === 'enterCode' && (
             <div>
                <p className="text-sm text-gray-500 mb-2">Nhập mã khôi phục cho tài khoản: <span className="font-bold text-gray-800">{userForRecovery?.username}</span></p>
                <label htmlFor="security_code_forgot" className="block text-sm font-medium text-gray-600 mb-1">Mã khôi phục (4 chữ số)</label>
                <input type="text" id="security_code_forgot" value={securityCode} onChange={(e) => setSecurityCode(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-800" maxLength={4} />
            </div>
        )}
        {forgotStep === 'resetPassword' && (
            <>
                <p className="text-sm text-gray-500 mb-2">Đặt lại mật khẩu cho: <span className="font-bold text-gray-800">{userForRecovery?.username}</span></p>
                <div>
                    <label htmlFor="password_reset" className="block text-sm font-medium text-gray-600 mb-1">Mật khẩu mới</label>
                    <input type="password" id="password_reset" value={password} onChange={(e) => setPassword(e.target.value)}
                        className="w-full bg-gray-50 border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-800" />
                </div>
                <div>
                    <label htmlFor="confirm_password_reset" className="block text-sm font-medium text-gray-600 mb-1">Xác nhận mật khẩu mới</label>
                    <input type="password" id="confirm_password_reset" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)}
                        className="w-full bg-gray-50 border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-800" />
                </div>
            </>
        )}
        <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg text-lg transition duration-300 ease-in-out transform hover:scale-105 shadow-lg shadow-blue-500/20">
          {forgotStep === 'resetPassword' ? 'Đặt lại Mật khẩu' : 'Tiếp tục'}
        </button>
      </form>
      <div className="text-center mt-6">
        <button onClick={() => switchView('login')} className="text-sm text-gray-500 hover:text-blue-600 transition">
          &larr; Quay lại Đăng nhập
        </button>
      </div>
    </>
  );

  const titles = {
    login: 'Đăng nhập vào hệ thống',
    register: 'Tạo tài khoản mới',
    forgot: 'Khôi phục Mật khẩu',
  };

  return (
    <div className="min-h-screen bg-gray-100 text-gray-800 flex flex-col justify-center items-center p-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
            <SolarLogo />
            <h1 className="text-3xl sm:text-4xl font-bold text-blue-600 mt-4">MPPT Controler VN</h1>
            <p className="text-gray-500 mt-2">{titles[view]}</p>
        </div>
        
        {error && <p className="bg-red-100 text-red-700 p-3 rounded-lg mb-4 text-sm text-center">{error}</p>}
        {success && <p className="bg-green-100 text-green-700 p-3 rounded-lg mb-4 text-sm text-center">{success}</p>}

        {view === 'login' && renderLogin()}
        {view === 'register' && renderRegister()}
        {view === 'forgot' && renderForgotPassword()}

      </div>
    </div>
  );
};

export default LoginPage;