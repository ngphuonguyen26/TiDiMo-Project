//code lai toan bo
import { useState } from 'react';
import axios from 'axios';

function AuthPage({ onLoginSuccess }) {
  const [isLogin, setIsLogin] = useState(true); // true: Login, false: Register
  const [formData, setFormData] = useState({ full_name: '', email: '', password: '' });
  const [message, setMessage] = useState('');
  const [isError, setIsError] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setIsError(false);

    const endpoint = isLogin ? '/api/auth/login' : '/api/auth/register';

    try {
      const res = await axios.post(`http://localhost:5000${endpoint}`, formData);
      
      if (isLogin) {
        // Lưu token và thông tin user vào localStorage của trình duyệt
        localStorage.setItem('token', res.data.token);
        localStorage.setItem('user', JSON.stringify(res.data.user));
        setMessage('Đăng nhập thành công!');
        if (onLoginSuccess) onLoginSuccess(res.data.user);
      } else {
        setMessage('Đăng ký thành công! Hãy chuyển sang Đăng nhập.');
        setIsLogin(true);
      }
    } catch (err) {
      setIsError(true);
      setMessage(err.response?.data?.message || 'Có lỗi xảy ra');
    }
  };

  return (
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      minHeight: '80vh',
      backgroundColor: '#f8fafc',
      fontFamily: 'sans-serif'
    }}>
      <div style={{
        width: '100%',
        maxWidth: '400px',
        backgroundColor: '#fff',
        padding: '32px',
        borderRadius: '12px',
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)'
      }}>
        <h2 style={{ textAlign: 'center', margin: '0 0 8px 0', color: '#0f172a' }}>
          {isLogin ? 'Chào mừng trở lại' : 'Tạo tài khoản mới'}
        </h2>
        <p style={{ textAlign: 'center', color: '#64748b', fontSize: '14px', marginBottom: '24px' }}>
          {isLogin ? 'Đăng nhập để lên lịch trình du lịch' : 'Khám phá các điểm đến cùng TiDiMo'}
        </p>

        {message && (
          <div style={{
            padding: '10px',
            marginBottom: '16px',
            borderRadius: '6px',
            backgroundColor: isError ? '#fee2e2' : '#dcfce7',
            color: isError ? '#dc2626' : '#16a34a',
            fontSize: '14px',
            textAlign: 'center'
          }}>
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {!isLogin && (
            <div>
              <label style={{ fontSize: '14px', fontWeight: '500', color: '#334155' }}>Họ và tên</label>
              <input
                type="text"
                name="full_name"
                required
                value={formData.full_name}
                onChange={handleChange}
                placeholder="Nguyễn Văn A"
                style={{ width: '100%', padding: '10px', marginTop: '6px', borderRadius: '6px', border: '1px solid #cbd5e1', boxSizing: 'border-box' }}
              />
            </div>
          )}

          <div>
            <label style={{ fontSize: '14px', fontWeight: '500', color: '#334155' }}>Email</label>
            <input
              type="email"
              name="email"
              required
              value={formData.email}
              onChange={handleChange}
              placeholder="example@gmail.com"
              style={{ width: '100%', padding: '10px', marginTop: '6px', borderRadius: '6px', border: '1px solid #cbd5e1', boxSizing: 'border-box' }}
            />
          </div>

          <div>
            <label style={{ fontSize: '14px', fontWeight: '500', color: '#334155' }}>Mật khẩu</label>
            <input
              type="password"
              name="password"
              required
              value={formData.password}
              onChange={handleChange}
              placeholder="••••••••"
              style={{ width: '100%', padding: '10px', marginTop: '6px', borderRadius: '6px', border: '1px solid #cbd5e1', boxSizing: 'border-box' }}
            />
          </div>

          <button
            type="submit"
            style={{
              padding: '12px',
              backgroundColor: '#0284c7',
              color: '#fff',
              border: 'none',
              borderRadius: '6px',
              fontWeight: '600',
              cursor: 'pointer',
              marginTop: '8px'
            }}
          >
            {isLogin ? 'Đăng nhập' : 'Đăng ký ngay'}
          </button>
        </form>

        <div style={{ marginTop: '20px', textAlign: 'center', fontSize: '14px', color: '#64748b' }}>
          {isLogin ? 'Chưa có tài khoản?' : 'Đã có tài khoản?'}{' '}
          <span
            onClick={() => { setIsLogin(!isLogin); setMessage(''); }}
            style={{ color: '#0284c7', fontWeight: '600', cursor: 'pointer' }}
          >
            {isLogin ? 'Đăng ký' : 'Đăng nhập'}
          </span>
        </div>
      </div>
    </div>
  );
}

export default AuthPage;