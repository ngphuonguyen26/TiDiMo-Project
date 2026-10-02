//Collection Page - Bo suu tap
import { useState, useEffect } from "react";
import axios from 'axios';
import styles from './Collection.module.css'; 

function CollectionPage() {
    //state de loc & search
  const [places, setPlaces] = useState([]);
  const [activePlace, setActivePlace] = useState(null);
  const [selectedCity, setSeletedCity] = useState('ALL');
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [searchKeyword, setSearchKeyword] = useState('');
  const [loading, setLoading] = useState(false);

  //danh sach tags danh muc
  const categoryTags = [
    {label: 'Tất cả', value: 'ALL'},
    {label: 'Cà phê & Check-in', value: 'CAFE'},
    {label: 'Điểm tham quan', value: 'SIGHTSEEING'},
    {label: 'Trải nghiệm vui chơi', value: 'EXPERIENCE'}
  ]

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchPlaces();
  };

  //ham goi API lay danh sach dia diem theo dieu kien loc
  const fetchPlaces = async () => {
    setLoading(true);
    try {
      const res = await axios.get('http://localhost:5000/api/places', {
        params: {
          city: selectedCity,
          category: selectedCategory,
          search: searchKeyword
        }
      });
      setPlaces(res.data.data);

    } catch(err) {
      console.error('Loi lay du lieu ve dia diem: ', err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToTrip = async (placeId) => {
      const token = localStorage.getItem('token');
      if(!token) {
        alert('Ban can dang nhap de them vao chuyen di');
        //set view auth
        return;
      }
      
      const day = prompt('Bạn muốn thêm địa điểm này vào ngày mấy? (vd: 1, 2)');
      if(!day) return;

      try {
        const tripsRes = await axios.get('http://localhost:5000/api/trips/my-trips', {
          headers: { Authorization: `Bearer ${token}`}
        });

        if (tripsRes.data.data.length === 0) {
          alert('Ban chua co chuyen di nao!');
          //set view tripplaner
          return;
        }

        const tripId = tripsRes.data.data[0].id;

        await axios.post(
          'http://localhost:5000/api/trips/add-places',
          { trip_id: tripId, place_id: placeId, day_number: parseInt(day)},
          {headers: {Authorization: `Bearer ${token}`}}

        );
        alert('Đã thêm thành công vào lịch trình!');
      } catch(error) {
        console.error(error);
        alert('Co loi xay ra khi them vao chuyen di');
      }

    }

  //tu dong goi API moi khi doi thanh pho hoac danh muc
  useEffect(() => {
    fetchPlaces();
  }, [selectedCity, selectedCategory]);


  return (
    <div className={styles.mainFilter}>
        {/*Bo loc & Danh sach -> Tim kiem va chon khu vuc*/}
              <div className={styles.searchBar}>
                <form onSubmit={handleSearchSubmit}>
                  <select value={selectedCity}
                    onChange={(e) => setSeletedCity(e.target.value)}
                  >
                    <option value="ALL">Tất cả các khu vực</option>
                    <option value="Huế">Huế</option>
                    <option value="Đà Nẵng">Đà Nẵng</option>
                  </select>

                  {/*Input Search*/}
                  <input type="text"
                    value={searchKeyword}
                    onChange={(e) => setSearchKeyword(e.target.value)}
                    placeholder="Tìm tên quán, món ăn, địa chỉ..."
                  />
                  <button type="submit">Tìm kiếm</button>
                </form>
                {/*Tags Danh muc category*/}
                <div className={styles.tagsCategory}>
                  {categoryTags.map((cat) => {
                    const isActive = selectedCategory === cat.value;
                    return (
                      <button
                        key={cat.value}
                        type="button"
                        onClick={() => setSelectedCategory(cat.value)}
                      >
                        {cat.label}
                      </button>
                    )
                  })}
                </div>
              </div>
              
              

              
   
    {activePlace ? (
      <div  style={{ backgroundColor: 'var(--bg--card)', padding: '32px', borderRadius: '16px', border: '1px solid var(--border-glow)' }}>
        <button 
          onClick={() => setActivePlace(null)}
          style={{ marginBottom: '20px', background: 'transparent', border: 'none', color: 'var(--accent-cyan)', cursor: 'pointer', fontSize: '14px' }}
          >← Quay lại danh sách
        </button>
        
    <h1 style={{ fontSize: '26px', color: '#fff', margin: '8px 0' }}>{activePlace.name}</h1>
    <p style={{ color: 'var(--text-muted)', fontSize: '14px' }}>📍 {activePlace.address}, {activePlace.city}</p>
    <p style={{ color: '#cbd5e1', fontSize: '14px', lineHeight: 1.6, margin: '16px 0' }}>{activePlace.description}</p>
    <div style={{ display: 'flex', gap: '20px', fontSize: '13px', color: 'var(--text-muted)' }}>
      <span>⭐ {activePlace.rating_avg}</span>
      <span>💰 {activePlace.price_min} - {activePlace.price_max}đ</span>
      <span>🕒 {activePlace.best_time_slot}</span>
    </div>

      </div>
    ) : (
      <div>
      {/*Show ra ket qua dia diem*/}
              <div className={styles.resultSearch}>
                <h3>Điểm đến tìm thấy</h3>
              </div>

              {loading ? (
                <p style={{color: 'var(--text-muted)'}}>Đang tìm kiếm...</p>
              ) : places.length === 0 ? (
                <div  style={{ textAlign: 'center', padding: '40px', backgroundColor: 'var(--bg-card)', borderRadius: '12px' }}>
                  <p style={{ color: 'var(--text-muted)' }}>Không tìm thấy</p>
                </div>
              ) : (
                <div className={styles.successLoading}>
                  {places.map((place) => (
                    <div className={styles.sL1} onClick={() => setActivePlace(place)} key={place.id}>
                      <div className={styles.sL2}>
                        <span>{place.category}</span>
                        <h4>{place.name}</h4>
                        <p>{place.address}</p>
                      </div>
                      <div className={styles.sL3}>
                        {place.city}
                      </div>
                      <button onClick={() => handleAddToTrip(place.id)} className={styles.btnAdd}>
                        + Thêm vào chuyến đi
                      </button>
                    </div>
                  ))}
                </div> 
              )}
              </div>
      
    )}
    </div>
  );
}
         
export default CollectionPage;
              
              
              