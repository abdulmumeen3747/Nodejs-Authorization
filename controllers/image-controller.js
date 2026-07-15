const Image = require("../models/image");
const { uploadToCloudinary } = require("../Helper/cloudinary-helper");
const cloudinary = require("../config/cloudinary");



const uploadImageController = async (req, res) => {
    try{

        //check if a file is provided
        if (!req.file) {
            return res.status(400).json({ 
                success: false,
                message: "No image file provided", 
            });
        }   

        //upload to cloudinary
        const {url, publicId} = await uploadToCloudinary(req.file.path);

        //store the image url and public Id in database and save.
        const newlyUploadedImage = new Image({
            url,
            publicId,
            uploadedBy: req.userInfo.userId
        });

        await newlyUploadedImage.save();

        res.status(201).json({
            success: true,
            message: "Image uploaded successfully",
            image: newlyUploadedImage
        });

    }catch(error){
        console.log(error);
        res.status(500).json({ 
            success: false,
            message: "Failed to upload image", 
        });
    }
};

const getAllImagesController = async (req, res) => {
    try{
        //paging i.e determining the number of pages and the number of images per page and skip
        const page = parseInt(req.query.page) || 1; // Current page number, default to 1 if not provided
        const limit = parseInt(req.query.limit) || 10;
        const skip = (page - 1) * limit;

        const sortBy = req.query.sortBy || 'createdAt'
        const sortOrder = req.query.sortOrder === 'asc' ? 1 : -1;
        const totalImage = await Image.countDocuments();
        const totalPage = Math.ceil(totalImage/limit);

        const sortObj = {};
        sortObj[sortBy] = sortOrder

        const allImages = await Image.find().sort(sortObj).skip(skip).limit(limit);
        res.status(200).json({
            success: true,
            currentPage: page,
            totalImage: totalImage,
            totalPage: totalPage,
            data: allImages
        });
        
    }catch(error){
        console.log(error);
        res.status(500).json({
            success: false,
            message: "Failed to fetch images"
        })
    }
};

const deleteImageController = async(req, res)=>{
    try{
        const getIdOfImageToBeDeleted = req.params.id;
        const userId = req.userInfo.userId;

        const image = await Image.findById(getIdOfImageToBeDeleted)
        if(!image){
            return res.status(400).json({
                success: false,
                message: "Image not found"
            })
        }

        //check if the image was uploaded by the user that wants to delete it
        if(image.uploadedBy.toString() !== userId){
            return res.status(404).json({
                success: false,
                message: "You are not authourized to delete this image"
            })
        }

        //delete the image from cloudinary
        await cloudinary.uploader.destroy(image.publicId);

        //delete image from the database
        await Image.findByIdAndDelete(getIdOfImageToBeDeleted)

        res.status(200).json({
            success: true,
            message: "Image deleted successfully"
        })

    }catch(e){
        console.log(e);
        res.status(500).json({
            success: false,
            message: "something went wrong"
        })
    }
}




    module.exports = {
    uploadImageController,
    getAllImagesController,
    deleteImageController
};