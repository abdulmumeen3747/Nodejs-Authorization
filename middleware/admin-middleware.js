
const isAdminUser = (req, res, next) => {
    if (!req.userInfo) {
        return res.status(401).json({
            success: false,
            message: 'Authentication required'
        });
    }

    if (!req.userInfo.role || req.userInfo.role.toLowerCase() !== 'admin') {
        return res.status(403).json({
            success: false,
            message: 'Access denied! Admin permission is required'
        });
    }

    next();
}


module.exports = isAdminUser;