const db = require('../config/db');

//chua viet cau lenh truy van =)))
// lay danh sach
exports.getAllGuides = async (req, res) => {
    try {
        const sql = `SELECT g.*, u.full_name as author_name 
        FROM guides g 
        JOIN users u ON g.user_id = u.id
        ORDER BY created_at DESC
        `; //viet cau lenh truy van
        const [guides] = await db.query(sql);
        res.status(200).json({
            success: true, data: guides
        });
    } catch (error) {
        console.error('Loi lay danh sach tu du lieu: ', error)
    }
};

//lay chi tiet mot bai viet
exports.getGuideDetail = async (req, res) => {
        const {id} = req.params;
        try {
            const sql = `SELECT g.*, u.full_name as author_name 
            FROM guides g 
            JOIN users u ON g.user_id = u.id
            WHERE g.id = ?
            `;
            const [guides] = await db.query(sql, [id]);
            if(guides.length === 0) {
                return res.status(404).json({
                    success: false, message: 'Khong tim thay bai viet'
                })
            }
            res.status(200).json({
                success: true, data: guides[0]
            }); //lay bai viet gan nhat
        } catch(error) {
            console.error('Loi lay bai viet: ', error);
            res.status(500).json({success: false, message: 'Loi server'});
        }
    
}
//tao bai viet can chia se - ko yeu cau token (authmiddleware)
exports.createGuide = async (req, res) => {
    const {title, category, content} = req.body;
    const userId = req.user.id;

    if(!title || !category || !content) {
        return res.status(400).json({
            success: false,
            message: 'Vui long dien day du tieu de, danh muc va noi dung'
        })
    }
    //category: flight, bus, solo_tips, safety
    //sua database: k co user_id - nguoi tao bai viet ??
    try {
        const [result] = await db.query ('INSERT INTO guides (title, category, content, user_id) VALUES (?,?,?,?)',
            [title, category, content, userId]
        );

        res.status(201).json({
            success: true,
            message: 'Chia se bai viet thanh cong!',
            guideId: result.insertId
        })
    } catch(error) {
        console.error('Loi tao bai viet', error);
        res.status(500).json({success: false, message: 'Loi server'});
    }
}

//chinh sua bai viet (cua minh)
exports.updateGuide = async (req, res) => {
    const {title, category, content} =  req.body;
    const userId = req.user.id;

    if(!title || !category || !content) {
        return res.status(400).json({
            success: false,
            message: 'Vui long dien day du tieu de, danh muc va noi dung'
        })
    }
    try {
        const sql = `UPDATE guides SET (title, category, content) VALUES (?,?,?) WHERE user_id = ?`;
        const [result] = await db.query (sql, [userId]);

        res.status(201).json({
            success: true,
            message: 'Chia se bai viet thanh cong!',
            guideId: result.insertId
        })
    } catch (error) {
        console.error('Loi cap nhat bai viet', error);
        res.status(500).json({success: false, message: 'Loi server'});
    }
}

//xoa bai viet

exports.deleteGuide = async (req, res) => {
    const {id} = req.params;
        try {
            const sql = `DELETE * FROM guides WHERE id = ?
            `;
            const [guides] = await db.query(sql, [id]);
            if(guides.length === 0) {
                return res.status(404).json({
                    success: false, message: 'Khong co bai viet can xoa'
                })
            }
            res.status(200).json({
                success: true, message: 'Da xoa bai viet thanh cong'
            }); 
        } catch(error) {
            console.error('Loi xoa bai viet: ', error);
            res.status(500).json({success: false, message: 'Loi server'});
        }
}