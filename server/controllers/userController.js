const db = require('../config/db');
const bcrypt = require('bcrypt');

// Lấy thông tin user hiện tại
exports.getProfile = async (req, res) => {
  try {
    const [users] = await db.query('SELECT id, email, full_name, avatar_url, bank_code, bank_account_no FROM users WHERE id = ?', [req.user.id]);
    if (users.length === 0) {
      return res.status(404).json({ success: false, message: 'Không tìm thấy người dùng' });
    }
    res.status(200).json({ success: true, user: users[0] });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Lỗi server' });
  }
};

// Cập nhật họ tên và email
exports.updateProfile = async (req, res) => {
  const { full_name, email } = req.body;
  const userId = req.user.id;

  if (!full_name || !email) {
    return res.status(400).json({ success: false, message: 'Vui lòng điền đủ họ tên và email' });
  }

  try {
    // Kiểm tra email mới có bị trùng với người khác không
    const [existing] = await db.query('SELECT id FROM users WHERE email = ? AND id != ?', [email, userId]);
    if (existing.length > 0) {
      return res.status(400).json({ success: false, message: 'Email này đã được tài khoản khác sử dụng' });
    }

    await db.query('UPDATE users SET full_name = ?, email = ? WHERE id = ?', [full_name, email, userId]);

    res.status(200).json({
      success: true,
      message: 'Cập nhật thông tin thành công',
      user: { id: userId, full_name, email }
    });
  } catch (error) {
    console.error('Lỗi update profile:', error);
    res.status(500).json({ success: false, message: 'Lỗi server' });
  }
};

// Đổi mật khẩu
exports.changePassword = async (req, res) => {
  const { old_password, new_password } = req.body;
  const userId = req.user.id;

  if (!old_password || !new_password) {
    return res.status(400).json({ success: false, message: 'Vui lòng nhập mật khẩu cũ và mới' });
  }

  if (new_password.length < 6) {
    return res.status(400).json({ success: false, message: 'Mật khẩu mới phải từ 6 ký tự trở lên' });
  }

  try {
    const [users] = await db.query('SELECT password_hash FROM users WHERE id = ?', [userId]);
    const user = users[0];

    // So khớp mật khẩu cũ
    const isMatch = await bcrypt.compare(old_password, user.password_hash);
    if (!isMatch) {
      return res.status(400).json({ success: false, message: 'Mật khẩu cũ không chính xác' });
    }

    // Băm mật khẩu mới và lưu
    const saltRounds = 10;
    const new_password_hash = await bcrypt.hash(new_password, saltRounds);
    await db.query('UPDATE users SET password_hash = ? WHERE id = ?', [new_password_hash, userId]);

    res.status(200).json({ success: true, message: 'Đổi mật khẩu thành công!' });
  } catch (error) {
    console.error('Lỗi change password:', error);
    res.status(500).json({ success: false, message: 'Lỗi server' });
  }
};