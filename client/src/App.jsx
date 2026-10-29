import { useState, useEffect } from 'react';
import axios from 'axios';
import AuthPage from './pages/AuthPage';
import TarotWidget from './components/TarotWidget';
import CollectionPage from './pages/CollectionPage';
import TripPlannerPage from './pages/TripPlannerPage';
import GuideBook from './pages/GuideBook';
import ProfilePage from './pages/ProfilePage';

import './App.css';


function App() {
  const [places, setPlaces] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);
  const [view, setView] = useState('home'); // 'home' hoặc 'auth'
  

  //kiem tra trang thai dang nhap
  useEffect(() => {
    // Kiểm tra xem user đã lưu trong localStorage chưa
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setCurrentUser(JSON.parse(savedUser));
    }

    //tai danh sach dia diem tu mysql
    axios.get('http://localhost:5000/api/places')
      .then(res => {
        // console.log('Du lieu tra ve:', res.data);
        setPlaces(res.data.data)})
      .catch(err => console.error('Loi lay du lieu dia diem: ',err));

  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setCurrentUser(null);
    setView('home');
  };

  function renderView() {
    switch (view) {
      case 'auth':
        return (
          <AuthPage onLoginSuccess={(user) => {
            setCurrentUser(user);
            setView('home');
          }} />
        );
      case 'collection':
        return <CollectionPage />;
      case 'plannertrip':
        return <TripPlannerPage />;
      case 'guidebook':
        /* Truyền currentUser vào để kiểm tra quyền sửa/xóa bài viết */
        return <GuideBook currentUser={currentUser} />;
      case 'profilepage':
        /* Truyền currentUser và hàm callback cập nhật state cho App */
        return <ProfilePage currentUser={currentUser} />;
      default:
        return (
          
            <main>
              <div className='div1'>
              <section>


              {/* {Banner hien thi dia diem noi bat} */}
              <div className='div11'>
                <span>✦ Điểm đến tuần này</span>
                <h1>Cầu vàng: Tọa độ "sống ảo" khiến du khách mê mẩn</h1>
                <p>Khám phá những góc check-in ít người biết và thưởng thức ẩm thực theo phong cách du lịch chậm.</p>  
              </div>

              {/* Vibe tag kham pha */}
              <div className='div12'>
                {['Tất cả', '#QuánLâuĐời', '#MustTry', '#ReviewTikTok', '#SốngẢo', '#ChillĐêm'].map((tag, i) => (
                <button key={tag}>
                  {tag}
                </button>
                ))}
              </div>

              {/* Danh sach dia diem doc */}
              <h3>
                <span>Điểm đến nổi bật</span>
              </h3>
              <div className='div13'>{places.map((place) => (
                <div className='div131'key={place.id}>
                  <div className='div1311'>
                    <span>{place.category}</span>
                    <h4>{place.name}</h4>
                    <p>{place.address}</p>
                  </div>
                  <div className='div1312'>
                    Khu vực: {place.city}
                  </div>
                </div>
              ))}
              </div>

            </section>

            <aside>
              <TarotWidget/>
            </aside>
          </div>
        </main>
        
      );
          
    }
  }

  return (
    <div className='divnav'>
      <nav className='nav'>
        
          <h2 onClick={() => setView('home')}>Tidimo</h2>
          <ul className='navbar'>
            <li className='sp1' onClick={() => setView('home')}>Trang chủ</li>
            <li className='sp2' onClick={() => setView('collection')}>Bộ sưu tập</li>
            <li className='sp3' onClick={() => setView('plannertrip')}>Kế hoạch chuyến đi</li>
            <li className='sp4' onClick={() => setView('guidebook')}>Sổ tay du lịch</li>
          </ul>
        
        {/* User / Login */}
        <div>
          {currentUser ? (
            <div className='divspan'>
              <span>
                Xin chào,{' '}
                <strong
                  onClick={() => setView('profilepage')}
                  style={{ cursor: 'pointer', color: 'var(--accent-cyan)' }}
                  title="Nhấn để tùy chỉnh trang cá nhân"
                >
                  {currentUser.full_name}
                </strong>
              </span>
              <button onClick={handleLogout}>Đăng xuất</button>
            </div>
          ) : (
            <button className='signBtn' onClick={() => setView('auth')}>
              Đăng nhập
            </button>
          )}
        </div>
      </nav>
      {/*Render thay doi view theo cac danh muc tren navbar*/}
      {renderView()}
      
    </div>
  );
}

export default App;