
const jwt = require('jsonwebtoken');


const authMiddleware = (req, res, next)=>{
    const authHeader = req.headers['authorization'];
    console.log(authHeader);

    const token = authHeader && authHeader.split(" ")[1];
    if(!token){
        return res.status(401).json({
            success: false,
            message: "Access denied! Please login into your account"
        })
    }

    //decode the token and verify it
    try{
        const decodeUserToken = jwt.verify(token, process.env.JWT_SECRET_KEY);
        console.log(decodeUserToken);
        
        req.userInfo = decodeUserToken;
        next();

    }catch(e){
        return res.status(401).json({
            success: false,
            message: "Invalid token! Please login into your account"
        })
    }   
}

module.exports = authMiddleware;