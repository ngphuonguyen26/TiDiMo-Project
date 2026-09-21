const db = require('../config/db');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

//sign up
exports.register = async (req, res) => {
    const {email, password, full_name } = req.body;

    if(!email || !password || !full_name) {
        return res.status(400).json({
            success: false,
            message: 'Please put enough information'
        })
    }
    try {
        const [existingUser] = await db.query('SELECT id FROM users WHERE email = ?', [email]);
        if (existingUser.length > 0) {
            return res.status(400).json({
                success: false,
                message: 'This email had signed up'
            })


        }
        const saltRounds = 10;
        const password_hash = await bcrypt.hash(password, saltRounds);

        const [result] = await db.query('INSERT INTO users (email, password_hash, full_name) VALUES (?,?,?)',[email, password_hash,full_name]);

        res.status(201).json( {
            success: true,
            message: 'Dang ky tai khoan thanh cong',
            userId: result.insertId
        })
    } catch(error) {
        console.error('Error in sign up', error);
            res.status(500).json({
                success: false,
                message: 'Loi server'
            });
    }
};

//sign in

exports.login = async (req, res) => {
    const {email, password} = req.body;

    if(!email || !password) {
        return res.status(400).json({
            success: false,
            message: 'Vui long dien email va mat khau'
        });
    }
    try {
        //tim user theo email
        const [users] = await db.query('SELECT * FROM users WHERE email = ?',[email]);
        if(users.length === 0) {
            return res.status(400).json({
                success: false,
                message: 'Email hoac mat khau ko chinh xac'
            })
        }

        const user = users[0];

        const isMatch = await bcrypt.compare(password, user.password_hash);
        if(!isMatch) {
            return res.status(400).json({
                success: false,
                message: 'Email hoac mat khau ko chinh xac'
            })
        }
        
        //tao ma token
        const token = jwt.sign( {
            id: user.id,
            email: user.email,
            full_name: user.full_name
        }, process.env.JWT_SECRET, 
        {expiresIn: '7d'});

        res.status(200).json({
            success: true,
            message: 'Dang nhap thanh cong',
            token,
            user: {
                id: user.id,
                email: user.email,
                full_name: user.full_name
            }
        });
    } catch (error) {
        console.error('Loi dang nhap: ', error);
        res.status(500).json({
            success: false,
            message: 'Loi server'
        })
    }
};