const express = require("express");
const authMiddleware = require("../middleware/auth-middleware");
const adminMiddleware = require("../middleware/admin-middleware");
const uploadMiddleware = require("../middleware/upload-middleware");
const { uploadImageController, getAllImagesController, deleteImageController } = require("../controllers/image-controller");

const router = express.Router();

//upload image route
router.post("/upload", authMiddleware, adminMiddleware, uploadMiddleware.single("image"), uploadImageController)


//get all images route
router.get("/get", authMiddleware, getAllImagesController);

//delete an image
router.delete("/:id", authMiddleware, deleteImageController);

module.exports = router;