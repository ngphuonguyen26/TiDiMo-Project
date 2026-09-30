const db = require('../config/db');

// lay danh sach
exports.getAllGuides = async (req, res) => {
    try {
        const sql = ``; //viet cau lenh truy van
        const [guides] = await db.query(sql);
        res.statuts(200).json({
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
            const sql = ``;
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
    const {title, category, content, step_order} = req.body;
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
        const [result] = await db.query ('INSERT INTO guides (user_id, title, category, content, step_oder) VALUES (?,?,?,?,?)',
            [userId, title, category, content, step_order]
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