import { useState, useEffect } from 'react';
import axios from 'axios';

function ProfilePage({ currentUser, onUpdateSuccess }) {
  const [fullName, setFullName] = useState(currentUser?.full_name || '');
  const [email, setEmail] = useState(currentUser?.email || '');
  
  // State đổi mật khẩu
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [infoMsg, setInfoMsg] = useState('');
  const [pwdMsg, setPwdMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const token = localStorage.getItem('token');

  const handleUpdateInfo = async (e) => {
    e.preventDefault();
    setInfoMsg('');
    setErrorMsg('');

    try {
      const res = await axios.put(
        'http://localhost:5000/api/users/profile',
        { full_name: fullName, email },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setInfoMsg(res.data.message);
      
      // Cập nhật lại localStorage và App
      const updatedUser = { ...currentUser, full_name: fullName, email };
      localStorage.setItem('user', JSON.stringify(updatedUser));
      onUpdateSuccess(updatedUser);
    } catch (err) {
      setErrorMsg(err.response?.data?.message || 'Lỗi cập nhật');
    }
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    setPwdMsg('');
    setErrorMsg('');

    if (newPassword !== confirmPassword) {
      setErrorMsg('Mật khẩu mới nhập lại không khớp!');
      return;
    }

    try {
      const res = await axios.put(
        'http://localhost:5000/api/users/change-password',
        { old_password: oldPassword, new_password: newPassword },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setPwdMsg(res.data.message);
      setOldPassword('');
      setNewPassword('');
      setConfirmPassword('');
    } catch (err) {
      setErrorMsg(err.response?.data?.message || 'Lỗi đổi mật khẩu');
    }
  };

  return (
    <div style={{ maxWidth: '700px', margin: '0 auto', padding: '32px 20px', width: '100%' }}>
      <h2 style={{ fontSize: '24px', color: 'var(--accent-cyan)', marginBottom: '24px' }}>
        Tài Khoản Cá Nhân 👤
      </h2>

      {errorMsg && (
        <div style={{ padding: '12px', borderRadius: '8px', backgroundColor: '#fee2e2', color: '#dc2626', marginBottom: '20px', fontSize: '14px' }}>
          {errorMsg}
        </div>
      )}

      {/* FORM THAY ĐỔI THÔNG TIN */}
      <div style={{ backgroundColor: 'var(--bg-card)', padding: '24px', borderRadius: '14px', border: '1px solid var(--border-glow)', marginBottom: '28px' }}>
        <h3 style={{ fontSize: '17px', color: '#fff', marginBottom: '16px' }}>Thông Tin Cơ Bản</h3>
        {infoMsg && <p style={{ color: '#4ade80', fontSize: '13px', marginBottom: '12px' }}>{infoMsg}</p>}

        <form onSubmit={handleUpdateInfo} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div>
            <label style={{ fontSize: '13px', color: 'var(--text-muted)' }}>Họ và tên</label>
            <input
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
              style={{ width: '100%', padding: '10px 12px', marginTop: '6px', borderRadius: '8px', border: '1px solid #334155', backgroundColor: '#0b1329', color: '#fff', boxSizing: 'border-box' }}
            />
          </div>

          <div>
            <label style={{ fontSize: '13px', color: 'var(--text-muted)' }}>Địa chỉ Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              style={{ width: '100%', padding: '10px 12px', marginTop: '6px', borderRadius: '8px', border: '1px solid #334155', backgroundColor: '#0b1329', color: '#fff', boxSizing: 'border-box' }}
            />
          </div>

          <button
            type="submit"
            style={{ padding: '10px 20px', borderRadius: '8px', border: 'none', backgroundColor: 'var(--accent-cyan)', color: '#070d1e', fontWeight: '600', cursor: 'pointer', alignSelf: 'flex-start', marginTop: '6px' }}
          >
            Lưu Thay Đổi
          </button>
        </form>
      </div>

      {/* FORM ĐỔI MẬT KHẨU */}
      <div style={{ backgroundColor: 'var(--bg-card)', padding: '24px', borderRadius: '14px', border: '1px solid #1e293b' }}>
        <h3 style={{ fontSize: '17px', color: '#fff', marginBottom: '16px' }}>Đổi Mật Khẩu</h3>
        {pwdMsg && <p style={{ color: '#4ade80', fontSize: '13px', marginBottom: '12px' }}>{pwdMsg}</p>}

        <form onSubmit={handleChangePassword} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div>
            <label style={{ fontSize: '13px', color: 'var(--text-muted)' }}>Mật khẩu hiện tại</label>
            <input
              type="password"
              value={oldPassword}
              onChange={(e) => setOldPassword(e.target.value)}
              required
              style={{ width: '100%', padding: '10px 12px', marginTop: '6px', borderRadius: '8px', border: '1px solid #334155', backgroundColor: '#0b1329', color: '#fff', boxSizing: 'border-box' }}
            />
          </div>

          <div>
            <label style={{ fontSize: '13px', color: 'var(--text-muted)' }}>Mật khẩu mới</label>
            <input
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              required
              placeholder="Tối thiểu 6 ký tự"
              style={{ width: '100%', padding: '10px 12px', marginTop: '6px', borderRadius: '8px', border: '1px solid #334155', backgroundColor: '#0b1329', color: '#fff', boxSizing: 'border-box' }}
            />
          </div>

          <div>
            <label style={{ fontSize: '13px', color: 'var(--text-muted)' }}>Nhập lại mật khẩu mới</label>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              style={{ width: '100%', padding: '10px 12px', marginTop: '6px', borderRadius: '8px', border: '1px solid #334155', backgroundColor: '#0b1329', color: '#fff', boxSizing: 'border-box' }}
            />
          </div>

          <button
            type="submit"
            style={{ padding: '10px 20px', borderRadius: '8px', border: '1px solid var(--accent-cyan)', backgroundColor: 'transparent', color: 'var(--accent-cyan)', fontWeight: '600', cursor: 'pointer', alignSelf: 'flex-start', marginTop: '6px' }}
          >
            Đổi Mật Khẩu
          </button>
        </form>
      </div>

    </div>
  );
}

export default ProfilePage;