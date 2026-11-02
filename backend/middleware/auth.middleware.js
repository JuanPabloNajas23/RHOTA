import jwt from 'jsonwebtoken';
import User from '../models/user.js';

const authMiddleware = async(req, res , next) => {
    try {
        const token = req.headers.authorization?.split(' ')[1];

        if(!token) {
            return res.status(401).json({
                message: 'Unauthorized'
            });

        }

        let decoded;
        try {
            decoded = jwt.verify(token, process.env.JWT_SECRET);
        } catch (jwtError) {
            if (jwtError.name === 'TokenExpiredError' ||
                jwtError.name === 'JsonWebTokenError' ||
                jwtError.name === 'NotBeforeError') {
                return res.status(401).json({
                    message: 'Unauthorized'
                });
            }
            throw jwtError;
        }

        const user = await User.findById(decoded.userId);

        if(!user) {
            return res.status(401).json({
                message: 'Unauthorized'
            });

        }

        req.user = user;
        next();


    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: 'Internal server error',
        });
    }
};

export default authMiddleware;