const db = require('../config/db');

exports.createTrip = async (req, res) => {
    const {title, start_date, end_date} = req.body;
    const userId = req.user.id;

    if(!title) {
        return res.status(400).json({
            success: false,
            message: 'Vui long nhap ten chuyen di'
        })
    }
    try {
        //sinh ma ngau nhien de chia se
        const share_code = 'trip_' + Math.random().toString(36).substring(2, 5);

        const [result] = await db.query(
            'INSERT INTO trips (creator_id, title, start_date, end_date, invite_code) VALUES (?,?,?,?,?)',
            [userId, title, start_date || null, end_date || null, share_code]
        );
        res.status(201).json({
            success: true,
            message: 'Tao chuyen di thanh cong',
            trip: {
                id: result.insertId,
                title,
                share_code
            }
        });
    } catch (error) {
        console.error('Loi tao chuyen di: ', error);
        res.status(500).json({
            success: false,
            message: 'Loi server'
        })
    }
};

exports.getUserTrips = async (req, res) => {
    const userId = req.user.id;
    try {
        const [trips] = await db.query (
            'SELECT * FROM trips WHERE creator_id = ?', [userId]
        );
        res.status(200).json({success: true, data: trips});
    } catch(error) {
        console.error('Loi truy xuat du lieu: ', error);
    }
};
exports.addPlaceToTrip = async(req, res) => {
    const { trip_id, place_id, day_number, note} = req.body;

    if(!trip_id || !place_id) {
        return res.status(400).json({
            success: false,
            message: 'Thieu thong tin chuyen di'
        });
    } 
    //itinerary_items -> chi tiet lich trinh theo ngay
    try {
        await db.query('INSERT INTO itinerary_items (trip_id, place_id, day_number, note) VALUES (?,?,?,?)',
            [trip_id, place_id, day_number || 1, note || '']
        );
        res.status(200).json({
            success: true,
            message: 'Da them vao lich trinh'
        });
    } catch(error) {
        console.error('Loi them dia diem vao lich trinh:', error);
        res.status(500).json({
            success: false,
            message: 'Loi server'
        })
    }
};

//lay chi tiet lich trinh cua chuyen di
exports.getTripDetail = async (req, res) => {
    const {id} = req.params;

    try {
        const [trips] = await db.query('SELECT * FROM trips WHERE id = ?', [id]);
        if(trips.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Khong tim thay chuyen di'
            });
        }
        //join bang itinerary_items voi places
        const sql = `
            SELECT it.id, it.day_number, it.note, p.name, p.address, p.category, p.city
            FROM itinerary_items it
            JOIN places p ON it.place_id = p.id
            WHERE it.trip_id = ?
            ORDER BY it.day_number ASC, it.id ASC
        `;
        
        
        const [details] = await db.query(sql, [id]);

        res.status(200).json({
            success: true,
            trip: trips[0],
            schedule: details
        });
    } catch (error) {
        console.error('LOi lay chi tiet chuyen di:', error);
        res.status(500).json({
            success: false,
            message: 'Loi server'
        });
    }
}