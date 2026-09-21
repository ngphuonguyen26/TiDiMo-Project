import { useState, useEffect } from 'react';
import AuthPage from './pages/AuthPage';

function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [view, setView] = useState('home'); // 'home' hoặc 'auth'

  useEffect(() => {
    // Kiểm tra xem user đã lưu trong localStorage chưa
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setCurrentUser(JSON.parse(savedUser));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setCurrentUser(null);
    setView('home');
  };

  return (
    <div>
      {/* Navbar đơn giản */}
      <nav style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '16px 32px',
        borderBottom: '1px solid #e2e8f0',
        backgroundColor: '#fff'
      }}>
        <h2 style={{ margin: 0, color: '#0284c7', cursor: 'pointer' }} onClick={() => setView('home')}>
          TiDiMo Travel
        </h2>
        <div>
          {currentUser ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <span>Xin chào, <strong>{currentUser.full_name}</strong></span>
              <button
                onClick={handleLogout}
                style={{ padding: '8px 14px', borderRadius: '6px', border: '1px solid #cbd5e1', cursor: 'pointer', background: 'transparent' }}
              >
                Đăng xuất
              </button>
            </div>
          ) : (
            <button
              onClick={() => setView('auth')}
              style={{ padding: '8px 16px', borderRadius: '6px', backgroundColor: '#0284c7', color: '#fff', border: 'none', cursor: 'pointer', fontWeight: '500' }}
            >
              Đăng nhập / Đăng ký
            </button>
          )}
        </div>
      </nav>

      {/* Nội dung thay đổi tùy view */}
      {view === 'auth' ? (
        <AuthPage onLoginSuccess={(user) => {
          setCurrentUser(user);
          setView('home');
        }} />
      ) : (
        <div style={{ padding: '40px 20px', textAlign: 'center' }}>
          <h1>Chào mừng đến với TiDiMo Travel</h1>
          <p>Màn hình Homepage với Banner, Thanh tìm kiếm và Bộ lọc sẽ được ráp vào đây.</p>
        </div>
      )}
    </div>
  );
}

export default App;