//code lai toan bo
import { useState } from 'react';
import axios from 'axios';
import styles from './AuthPage.module.css'; //style css cho jsx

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
    <div className={styles.container}>
      <div className={styles.card}>
        <h2 className={styles.title}>
          {isLogin ? 'Chào mừng quay trở lại' : 'Tạo tài khoản mới'}
        </h2>
        <p className={styles.subtitle}>
          {isLogin ? 'Đăng nhập để lên lịch trình du lịch' : 'Khám phá các điểm đến cùng Tidimo'}
        </p>
        
        {/* {message && (
          <div>

          </div>
        )} */}

        <form  className={styles.form} onSubmit={handleSubmit}>
          {!isLogin && (
            <div className={styles.t1}>
              <label  className={styles.label1}>Họ và tên</label>
              <input className={styles.inputname}
                type='text' name="full_name" required 
                value={formData.full_name}
                onChange={handleChange}
                placeholder='Nguyen Van A'
              
              />
            </div>
          )}

          <div  className={styles.t1}>
            <label className={styles.label2} >Email</label>
            <input type ="email" 
            name="email" className={styles.input} 
            required
            value={formData.email}
            onChange={handleChange}
            placeholder='example@gmail.com'
            />
          </div>
          
          <div  className={styles.t1}>
          <label  className={styles.label3} >Mật khẩu</label>
          <input type="password" 
            name="password" 
            className={styles.password}
            required
            value={formData.password}
            onChange={handleChange}
            placeholder='******' />
          
          </div>
          <button type="submit" className={styles.submitBtn}>
            {isLogin ? "Đăng nhập" : "Đăng ký ngay"}
          </button>
        </form>
        <div className={styles.spanlogres}>
          {isLogin ? 'Chưa có tài khoản' : 'Đã có tài khoản'} {' '}
          <span className={styles.span} onClick={() => {setIsLogin(!isLogin); setMessage('');}}>
            {isLogin ? 'Đăng ký' : 'Đăng nhập'}
          </span>
        </div>
      </div>
    </div>
  );
 
  
}

export default AuthPage;