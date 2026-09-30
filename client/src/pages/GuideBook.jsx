import {useState, useEffect} from 'react';
import axios from 'axios';

function GuideBook() {
    //so tay huong dan du lich
    const [guides, setGuides] = useState([]);
    const [activeGuide, setActiveGuide] = useState(null);
    const [isCreate, setIsCreate] = useState(false);

    //state form viet bai
    const [title, setTitle] = useState('');
    const [category, setCategory] = useState('');
    const [content, setContent] = useState('');

    //khong yeu cau dang nhap

    const fetchGuides = async () => {
        try {
            const res = await axios.get('http://localhost:5000/api/guides');
            setGuides(res.data.data);
        } catch(error) {
            console.error('Loi tai: ',error);
        }
    };
    useEffect(() => {
        fetchGuides();
    }, []);

    const handleCreateSubmit = async (e) => {
        e.preventDefault();
        
        if(!token) {
            alert('Ban can dang nhap de dang bai chia se');
            return;
        }

        try {
            await axios.post(
                'http://localhost:5000/api/guides',
                {title, category, content},
                {headers: {Authorization: `Bearer ${token}`}}
            );
            alert('Dang bai thanh cong');
            setIsCreate(false);
            setTitle(''); setCategory(''); setContent('');
            fetchGuides();
        } catch(error) {
            alert(error.response?.data?.message || 'Co loi khi tao bai viet');
        }
    };
    return (
        <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '32px 20px', width: '100%' }}>
      
      {/* 1. Tiêu đề & Nút tạo bài */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
        <div>
          <h2 style={{ fontSize: '26px', color: 'var(--accent-cyan)', margin: '0 0 6px 0' }}>
            Sổ Tay Kinh Nghiệm 📖
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '14px', margin: 0 }}>
            Những chia sẻ thực tế từ cộng đồng du lịch tự túc
          </p>
        </div>

        <button
          onClick={() => {
            if (!token) return alert('Vui lòng đăng nhập để viết bài!');
            setIsCreate(true);
          }}
          style={{
            padding: '10px 20px',
            borderRadius: '20px',
            backgroundColor: 'var(--accent-cyan)',
            color: '#070d1e',
            border: 'none',
            fontWeight: '600',
            cursor: 'pointer',
            fontSize: '13px'
          }}
        >
          ✍️ Viết Bài Mới
        </button>
      </div>

      {/* 2. Modal Tạo bài viết */}
      {isCreate && (
        <div style={{
          backgroundColor: 'var(--bg-card)',
          padding: '24px',
          borderRadius: '16px',
          border: '1px solid var(--accent-cyan)',
          marginBottom: '32px'
        }}>
          <h3 style={{ color: '#fff', marginBottom: '16px', fontSize: '18px' }}>Chia Sẻ Kinh Nghiệm Của Bạn</h3>
          <form onSubmit={handleCreateSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <input
              type="text"
              placeholder="Tiêu đề bài viết (VD: Bí kíp ăn sập Huế chỉ với 500k/người...)"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              style={{ padding: '10px 14px', borderRadius: '8px', border: '1px solid #334155', backgroundColor: '#0b1329', color: '#fff' }}
            />
            <input
              type="text"
              placeholder="Tóm tắt ngắn (1-2 câu miêu tả cốt lõi)"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              required
              style={{ padding: '10px 14px', borderRadius: '8px', border: '1px solid #334155', backgroundColor: '#0b1329', color: '#fff' }}
            />
            
            <textarea
              placeholder="Nội dung chi tiết: lịch trình, chi phí, lưu ý..."
              rows={6}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              required
              style={{ padding: '12px 14px', borderRadius: '8px', border: '1px solid #334155', backgroundColor: '#0b1329', color: '#fff', lineHeight: '1.5' }}
            />
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
              <button
                type="button"
                onClick={() => setIsCreate(false)}
                style={{ padding: '8px 16px', borderRadius: '8px', border: '1px solid #334155', background: 'transparent', color: 'var(--text-muted)', cursor: 'pointer' }}
              >
                Hủy
              </button>
              <button
                type="submit"
                style={{ padding: '8px 20px', borderRadius: '8px', border: 'none', backgroundColor: 'var(--accent-cyan)', color: '#070d1e', fontWeight: '600', cursor: 'pointer' }}
              >
                Đăng Bài
              </button>
            </div>
          </form>
        </div>
      )}

      {/* 3. Chi tiết 1 bài viết (Nếu đang bấm vào xem) */}
      {activeGuide ? (
        <div style={{ backgroundColor: 'var(--bg-card)', padding: '32px', borderRadius: '16px', border: '1px solid var(--border-glow)' }}>
          <button
            onClick={() => setActiveGuide(null)}
            style={{ marginBottom: '20px', background: 'transparent', border: 'none', color: 'var(--accent-cyan)', cursor: 'pointer', fontSize: '14px' }}
          >
            ← Quay lại danh sách
          </button>
          

          <h1 style={{ fontSize: '26px', color: '#fff', margin: '8px 0' }}>{activeGuide.title}</h1>
          <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginBottom: '24px' }}>
            Tác giả: <strong style={{ color: '#fff' }}>{activeGuide.author_name}</strong> • Ngày đăng: {new Date(activeGuide.created_at).toLocaleDateString('vi-VN')}
          </p>

          <div style={{ fontSize: '15px', color: '#cbd5e1', lineHeight: '1.8', whiteSpace: 'pre-line' }}>
            {activeGuide.content}
          </div>
        </div>
      ) : (
        /* 4. Lưới danh sách bài viết (Style bìa truyện/tạp chí) */
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '24px' }}>
          {guides.map((item) => (
            <div
              key={item.id}
              onClick={() => setActiveGuide(item)}
              style={{
                backgroundColor: 'var(--bg-card)',
                borderRadius: '14px',
                border: '1px solid #1e293b',
                overflow: 'hidden',
                cursor: 'pointer',
                transition: 'all 0.2s',
                display: 'flex',
                flexDirection: 'column'
              }}
            >
             
              <div style={{ padding: '20px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                
                <h3 style={{ fontSize: '17px', color: '#fff', margin: '0 0 10px 0', lineHeight: '1.4' }}>
                  {item.title}
                </h3>
                <p style={{ fontSize: '13px', color: 'var(--text-muted)', lineHeight: '1.5', margin: 0, flex: 1 }}>
                  {item.summary}
                </p>
                <div style={{ marginTop: '16px', paddingTop: '12px', borderTop: '1px solid #1e293b', fontSize: '12px', color: '#64748b' }}>
                  ✍️ {item.author_name}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

    </div>

    );
}

export default GuideBook;