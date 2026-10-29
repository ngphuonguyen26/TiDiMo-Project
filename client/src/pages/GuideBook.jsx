import {useState, useEffect} from 'react';
import axios from 'axios';

function GuideBook({currentUser}) {
    //so tay huong dan du lich
    const [guides, setGuides] = useState([]);
    const [activeGuide, setActiveGuide] = useState(null);
    const [isCreate, setIsCreate] = useState(false);

    //state form viet bai
    const [title, setTitle] = useState('');
    const [category, setCategory] = useState('');
    const [content, setContent] = useState('');
    
    //luu bai viet dang sua
    const [editingGuide, setEditingGuide] = useState(null); 


    //khong yeu cau dang nhap
    const token = localStorage.getItem('token');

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

        // Xóa bài viết
    const handleDeleteGuide = async (id) => {
      if (!window.confirm('Bạn có chắc chắn muốn xóa bài viết này không?')) return;
      try {
        await axios.delete(`http://localhost:5000/api/guides/${id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        alert('Đã xóa bài viết thành công');
        setActiveGuide(null);
        fetchGuides();
      } catch (err) {
        alert(err.response?.data?.message || 'Lỗi khi xóa bài');
      }
    };

    // Gửi form cập nhật bài viết
    const handleUpdateSubmit = async (e) => {
      e.preventDefault();
      try {
        await axios.put(
          `http://localhost:5000/api/guides/${editingGuide.id}`,
          editingGuide,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        alert('Cập nhật bài viết thành công!');
        setEditingGuide(null);
        setActiveGuide(null);
        fetchGuides();
      } catch (err) {
        alert(err.response?.data?.message || 'Lỗi khi cập nhật');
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
          backgroundColor: 'var(--bg--card)',
          padding: '24px',
          borderRadius: '16px',
          border: '1px solid var(--accent-cyan)',
          marginBottom: '32px'
        }}>
          <h3 style={{ color: 'var(--text-main)', marginBottom: '16px', fontSize: '18px' }}>Chia Sẻ Kinh Nghiệm Của Bạn</h3>
          <form onSubmit={handleCreateSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <input
              type="text"
              placeholder="Tiêu đề bài viết (VD: Bí kíp ăn sập Huế chỉ với 500k/người...)"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              style={{ padding: '10px 14px', borderRadius: '8px', border: '1px solid #334155', backgroundColor: '#ffffff', color: 'var(--text-main)' }}
            />
            <input
              type="text"
              placeholder="Flight/Solo tips/Bus/Time"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              required
              style={{ padding: '10px 14px', borderRadius: '8px', border: '1px solid #334155', backgroundColor: '#ffffff', color: 'var(--text-main)' }}
            />
            
            <textarea
              placeholder="Nội dung chi tiết: lịch trình, chi phí, lưu ý..."
              rows={6}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              required
              style={{ padding: '12px 14px', borderRadius: '8px', border: '1px solid #334155', backgroundColor: '#ffffff', color: 'var(--text-main)', lineHeight: '1.5' }}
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

      {/* 3. Modal Chỉnh Sửa bài viết */}
      {editingGuide && (
        <div style={{
          backgroundColor: 'var(--bg-card)',
          padding: '24px',
          borderRadius: '16px',
          border: '1px solid var(--accent-cyan)',
          marginBottom: '32px'
        }}>
          <h3 style={{ color: 'var(--text-main)', marginBottom: '16px', fontSize: '18px' }}>Chỉnh Sửa Bài Viết</h3>
          <form onSubmit={handleUpdateSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <input
              type="text"
              placeholder="Tiêu đề bài viết"
              value={editingGuide.title}
              onChange={(e) => setEditingGuide({ ...editingGuide, title: e.target.value })}
              required
              style={{ padding: '10px 14px', borderRadius: '8px', border: '1px solid #334155', backgroundColor: '#ffffff', color: 'var(--text-main)' }}
            />
            <input
              type="text"
              placeholder="Thể loại"
              value={editingGuide.category || ''}
              onChange={(e) => setEditingGuide({ ...editingGuide, category: e.target.value })}
              required
              style={{ padding: '10px 14px', borderRadius: '8px', border: '1px solid #334155', backgroundColor: '#ffffff', color: 'var(--text-main)' }}
            />
            <textarea
              placeholder="Nội dung chi tiết"
              rows={6}
              value={editingGuide.content}
              onChange={(e) => setEditingGuide({ ...editingGuide, content: e.target.value })}
              required
              style={{ padding: '12px 14px', borderRadius: '8px', border: '1px solid #334155', backgroundColor: '#ffffff', color: 'var(--text-main)', lineHeight: '1.5' }}
            />
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
              <button
                type="button"
                onClick={() => setEditingGuide(null)}
                style={{ padding: '8px 16px', borderRadius: '8px', border: '1px solid #334155', background: 'transparent', color: 'var(--text-muted)', cursor: 'pointer' }}
              >
                Hủy
              </button>
              <button
                type="submit"
                style={{ padding: '8px 20px', borderRadius: '8px', border: 'none', backgroundColor: 'var(--accent-cyan)', color: '#070d1e', fontWeight: '600', cursor: 'pointer' }}
              >
                Lưu Thay Đổi
              </button>
            </div>
          </form>
        </div>
      )}

      {/* 4. Chi tiết 1 bài viết */}
      {activeGuide ? (
        <div style={{ backgroundColor: 'var(--bg-card)', padding: '32px', borderRadius: '16px', border: '1px solid var(--border-glow)' }}>
          <button
            onClick={() => {
              setActiveGuide(null);
              setEditingGuide(null);
            }}
            style={{ marginBottom: '20px', background: 'transparent', border: 'none', color: 'var(--accent-cyan)', cursor: 'pointer', fontSize: '14px' }}
          >
            ← Quay lại danh sách
          </button>

          {/* Cụm nút Chỉnh sửa / Xóa: Chỉ hiện khi người dùng đăng nhập chính là tác giả */}
          {currentUser && currentUser.id === activeGuide.user_id && (
            <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
              <button
                onClick={() => setEditingGuide(activeGuide)}
                style={{
                  padding: '6px 14px',
                  borderRadius: '6px',
                  border: '1px solid var(--accent-cyan)',
                  backgroundColor: 'transparent',
                  color: 'var(--accent-cyan)',
                  cursor: 'pointer',
                  fontSize: '13px',
                  fontWeight: '500'
                }}
              >
                ✏️ Chỉnh sửa
              </button>
              <button
                onClick={() => handleDeleteGuide(activeGuide.id)}
                style={{
                  padding: '6px 14px',
                  borderRadius: '6px',
                  border: '1px solid #ef4444',
                  backgroundColor: 'transparent',
                  color: '#ef4444',
                  cursor: 'pointer',
                  fontSize: '13px',
                  fontWeight: '500'
                }}
              >
                🗑️ Xóa bài
              </button>
            </div>
          )}

          {activeGuide.category && (
            <span style={{ fontSize: '12px', color: 'var(--accent-cyan)', fontWeight: 'bold', textTransform: 'uppercase' }}>
              #{activeGuide.category}
            </span>
          )}

          <h1 style={{ fontSize: '26px', color: 'var(--text-main)', margin: '8px 0' }}>{activeGuide.title}</h1>
          <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginBottom: '24px' }}>
            Tác giả: <strong style={{ color: 'var(--text-main)' }}>{activeGuide.author_name}</strong> • Ngày đăng: {new Date(activeGuide.created_at).toLocaleDateString('vi-VN')}
          </p>

          <div style={{ fontSize: '15px', color: '#cbd5e1', lineHeight: '1.8', whiteSpace: 'pre-line' }}>
            {activeGuide.content}
          </div>
        </div>
      ) : (
        /* 5. Lưới danh sách bài viết (Style bìa truyện/tạp chí) */
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '24px' }}>
          {guides.map((item) => (
            <div
              key={item.id}
              onClick={() => setActiveGuide(item)}
              style={{
                backgroundColor: 'var(--bg--card)',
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
                
                <h3 style={{ fontSize: '17px', color: 'var(--text-main)', margin: '0 0 10px 0', lineHeight: '1.4' }}>
                  {item.title}
                </h3>
                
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