const db = require('../config/db');

//lay all list dia diem
exports.getAllPlaces = async (req, res) => {
    const {city, category, search} = req.query;
    try {
        let sql = 'SELECT * FROM places WHERE 1=1';
        const params = [];
        
        if (city && city !== 'Tat ca') {
            sql += ' AND city = ?';
            params.push(city);
        }
        if (category && category !== 'ALL') {
            sql += ' AND category = ?';
            params.push(category);
        }
        if (search) {
            sql += ' AND (name LIKE ? OR address LIKE ?)';
            params.push(`%${search}%`, `%${search}%`)
        }

        sql += ' ORDER BY created_at DESC';
   
        // const query = `
        //     SELECT p.*, GROUP_CONCAT(t.name) AS tags
        //     FROM places p
        //     LEFT JOIN place_tags pt ON p.id = pt.place_id
        //     LEFT JOIN tags t ON pt.tag_id = t.id
        //     GROUP BY p.id
        // `;
        // const [places] = await db.query(query);

        // // Xử lý chuỗi tags thành mảng
        // const formattedPlaces = places.map(place => ({
        //     ...place,
        //     tags: place.tags ? place.tags.split(',') : []
        // }));
        const [places] = await db.query(sql, params);

        res.status(200).json({
            success: true,
            data: places
        });
    } catch(error) {
        console.error('Loi khi lay places:' , error.message);
        res.status(500).json({
            success: false,
            message: 'Loi server, khong the lay du lieu'
        });
    }
};