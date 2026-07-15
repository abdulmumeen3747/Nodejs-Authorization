const multer = require('multer');
const path = require('path');

//set our multer storage engine
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, 'uploads/');
    },
    filename: function (req, file, cb) {
        cb(null, file.fieldname + '-' + Date.now() + path.extname(file.originalname));
    }
});

//filter to only accept image files
const checkfileType = (req, file, cb) => {
    if(file.mimetype.startsWith('image')){
        cb(null, true);
    } else {
        cb(new Error('Only image files are allowed!'))
    }
}


//multer middleware
module.exports = multer({
    storage: storage,
    fileFilter: checkfileType,
    limits: {
        fileSize: 5 * 1024 * 1024 //5MB file size limit
    },
})