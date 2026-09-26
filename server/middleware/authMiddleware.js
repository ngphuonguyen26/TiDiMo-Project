const jwt = require('jsonwebtoken');

module.exports = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    //token gui len theo chuan
    const token = authHeader && authHeader.split(' ')[1];

    if(!token) {
        return res.status(401).json({
            success: false,
            message: 'Ban can dang nhap de thuc hien chuc nang nay'
        });
    }
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();
    } catch (error) {
        return res.status(403).json({
            success: false,
            message: 'Phien dang nhap het han. Vui long dang nhap lai'
        })
    };
}