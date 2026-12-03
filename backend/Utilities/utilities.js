// import jwt from 'jsonwebtoken';
// import 'dotenv/config';


// export  function authenticateToken(req, res, next) {
//     const authHeader = req.headers.authorization;
//     const token = authHeader && authHeader.split(' ')[1];

//     if (!token) {
//         return res.sendStatus(401); // Unauthorized
//     }

//     jwt.verify(token, process.env.ACCESS_TOKEN_SECRET, (err, user) => {

//         if (err) {
//             return res.sendStatus(403); // Forbidden
//         }

//         // Agar sab theek hai, to user ka data request mein save kar lo
//         req.user = user;
        
        
//         next();


// })

// }

import jwt from 'jsonwebtoken';
import 'dotenv/config';

export function authenticateToken(req, res, next) {
    const authHeader = req.headers.authorization;
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) return res.sendStatus(401);

    // Debugging line (sirf check karne ke liye)
    // console.log("SECRET USED:", process.env.ACCESS_TOKEN_SECRET);

    jwt.verify(token, process.env.ACCESS_TOKEN_SECRET, (err, user) => {
        if (err) {
            console.error("JWT Verify Error:", err.message); // Ye terminal par error batayega
            return res.sendStatus(403);
        }
        req.user = user;
        next();
    });
}
