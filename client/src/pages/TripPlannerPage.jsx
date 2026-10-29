import {useState, useEffect} from 'react';
import axios from 'axios';

function TripPlannerPage() {
    const [trips, setTrips] = useState([]);
    const [selectedTrip, setSelectedTrip] = useState(null);
    const [tripSchedule, setTripSchedule] = useState([]);
    const [newTitle, setNewTitle] = useState('');
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');
    const [loading, setLoading] = useState(false);

    const token = localStorage.getItem('token');

    //lay danh sach chuyen di cua user
    const fetchMyTrips = async () => {
        if(!token) return;
        try {
            const res = await axios.get('http://localhost:5000/api/trips/my-trips', {
                headers: {Authorization: `Bearer ${token}`}
            });
            setTrips(res.data.data);
            if(res.data.data.length > 0 && !selectedTrip) {
                loadTripDetail(res.data.data[0].id)
            }
        } catch (error) {
            console.error('Loi lay du lieu trips:',error)
        }
    };
    //lay chi tiet lich trinh cua mot chuyen di
    const loadTripDetail = async (tripId) => {
        try {
            const res = await axios.get(`http://localhost:5000/api/trips/${tripId}`);
            setSelectedTrip(res.data.trip);
            setTripSchedule(res.data.schedule);
        } catch(error) {
            console.error('Loi lay chi tiet trip:',error)
        }
    };

    useEffect(() => {
        fetchMyTrips();
    }, []);

    //xu ly tao chuyen di moi
    const handleCreateTrip = async (e) => {
        e.preventDefault();
        if(!newTitle.trim()) return;

        try {
            setLoading(true);
            await axios.post('http://localhost:5000/api/trips',
                {title: newTitle,
                start_date: startDate,
                end_date: endDate}, 
                {headers: {Authorization: `Bearer ${token}`}}
            );
            setNewTitle('');
            setStartDate('');
            setEndDate('');
            fetchMyTrips();
        } catch (error) {
            alert(err.response?.data?.message || 'Khong the tao chuyen di');
        } finally {
            setLoading(false);
        }
    };
    //gom nhom dia diem theo tung ngay
    //thieu bo sung sau
    const daysGrouped = tripSchedule.reduce((acc, item) => {
        const day = item.day_number || 1;
        if(!acc[day]) acc[day] = [];
        acc[day].push(item);
        return acc;
    }, {});

    
    

    if(!token) {
        return (
            <div>
                <p>Vui long dang nhap de bat dau len lich trinh chuyen di cua ban</p>
            </div>
        );
    }
    //tiep tuc code giao dien trang 
    return (
    <div style={{ maxWidth: '1240px', margin: '0 auto', padding: '30px 20px', width: '100%' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '320px 1fr', gap: '30px', alignItems: 'start' }}>
        
        
        <aside style={{backgroundColor: 'var(--bg-card)', padding: '20px', borderRadius: '16px', border: '1px solid var(--border-glow)' }}>
          <h3 style={{ fontSize: '18px', color: 'var(--accent-cyan)', marginBottom: '16px' }}>
            Chuyến Đi Của Bạn ✈️
          </h3>

          <form onSubmit={handleCreateTrip} style={{ display: 'flex', fontFamily: "Arial, Helvetica, sans-serif" ,flexDirection: 'column', gap: '8px', marginBottom: '20px' }}>
            <input
              type="text"
              placeholder="VD: Huế 3N2Đ Chill..."
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              style={{
                flex: 1,
                padding: '8px 12px',
                borderRadius: '8px',
                border: '1px solid #334155',
                backgroundColor: '#ffffff',
                color: 'var(--text-main)',
                fontSize: '13px',
                outline: 'none'
              }}
            />
            <div style={{display: 'flex',fontSize: '13px', gap: '8px'}}>
              <label style={{color: '#ffffff'}}>Ngày bắt đầu: </label>
              <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)}/>
            </div >
            <div style={{display: 'flex',fontSize: '13px', gap: '8px'}}>
              <label style={{color: '#ffffff'}}>Ngày kết thúc: </label>
              <input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)}/>
            </div>
            
            <button
              type="submit"
              disabled={loading}
              style={{
                padding: '8px 14px',
                backgroundColor: 'var(--accent-cyan)',
                color: '#070d1e',
                border: 'none',
                borderRadius: '8px',
                fontWeight: '600',
                cursor: 'pointer',
                fontSize: '13px'
              }}
            >
              + Tạo
            </button>
          </form>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {trips.length === 0 ? (
              <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>Chưa có chuyến đi nào. Hãy tạo chuyến đi đầu tiên!</p>
            ) : (
              trips.map((t) => (
                <div
                  key={t.id}
                  onClick={() => loadTripDetail(t.id)}
                  style={{
                    padding: '12px 14px',
                    borderRadius: '10px',
                    backgroundColor: selectedTrip?.id === t.id ? '#1e2e4a' : 'transparent',
                    border: selectedTrip?.id === t.id ? '1px solid var(--accent-cyan)' : '1px solid #1e293b',
                    cursor: 'pointer',
                    transition: 'all 0.2s'
                  }}
                >
                  <h4 style={{ fontSize: '14px', color: '#fff', margin: 0 }}>{t.title}</h4>
                  <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Mã: {t.share_code}</span>
                </div>
              ))
            )}
          </div>
        </aside>

        {/* CỘT PHẢI: TIMELINE THEO NGÀY */}
        <section style={{ backgroundColor: 'var(--bg-card)', padding: '24px', borderRadius: '16px', border: '1px solid var(--border-glow)' }}>
          {selectedTrip ? (
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', borderBottom: '1px solid #1e293b', paddingBottom: '16px' }}>
                <div>
                  <h2 style={{ fontSize: '22px', color: '#fff', margin: '0 0 6px 0' }}>{selectedTrip.title}</h2>
                  <span style={{ fontSize: '12px', color: 'var(--accent-cyan)' }}>Mã chia sẻ: {selectedTrip.share_code}</span>
                </div>
              </div>

              {/* Danh sách các ngày */}
              {Object.keys(daysGrouped).length === 0 ? (
                <div style={{ textAlign: 'center', padding: '40px 0', color: 'var(--text-muted)' }}>
                  <p>Lịch trình còn trống!</p>
                  <p style={{ fontSize: '13px' }}>Hãy quay lại trang <strong>Khám Phá</strong> và thêm các quán ăn, điểm đến yêu thích vào chuyến đi này.</p>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                  {Object.keys(daysGrouped).sort().map((day) => (
                    <div key={day}>
                      <h4 style={{
                        fontSize: '15px',
                        color: 'var(--accent-cyan)',
                        marginBottom: '12px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px'
                      }}>
                        <span style={{ backgroundColor: 'rgba(45, 212, 191, 0.1)', padding: '4px 10px', borderRadius: '6px' }}>
                          Ngày {day}
                        </span>
                      </h4>

                      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', borderLeft: '2px dashed #334155', paddingLeft: '16px', marginLeft: '12px' }}>
                        {daysGrouped[day].map((item, idx) => (
                          <div
                            key={idx}
                            style={{
                              backgroundColor: '#ffffff',
                              padding: '12px 16px',
                              borderRadius: '8px',
                              border: '1px solid var(--border-subtle)'
                            }}
                          >
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                              <h5 style={{ fontSize: '14px', color: '#fff', margin: '0 0 4px 0' }}>{item.name}</h5>
                              <span style={{ fontSize: '11px', color: 'var(--accent-cyan)' }}>{item.category}</span>
                            </div>
                            <p style={{ fontSize: '12px', color: 'var(--text-muted)', margin: 0 }}>📍 {item.address}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <p style={{ color: 'var(--text-muted)', textAlign: 'center' }}>Chọn một chuyến đi ở cột bên trái để xem lịch trình.</p>
          )}
        </section>

      </div>
    </div>
  );
}

export default TripPlannerPage;