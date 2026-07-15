const User = require('../models/user');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');


//Registering user
const registerUser = async(req, res)=>{
    try{
        const {username, email, password, role} = req.body;
        const existingUser = await User.findOne({$or: [{email}, {username}]});
        if(existingUser){
            return res.status(400).json({
                success: false,
                message: "This Email Already exist in our database! Please use another email"
            });
        }

        //hash the user password
        const salt = await bcrypt.genSalt(10);
        const hashPassword = await bcrypt.hash(password, salt);

        //create new user and save
        const newlyCreatedUser = new User({
            username,
            email,
            password: hashPassword,
            role: role || 'user'
        })

        await newlyCreatedUser.save();

        if(newlyCreatedUser){
            res.status(201).json({
                success: true,
                message: "New user created successfully"
            })
        }else{
            res.status(400).json({
                success: false,
                message: "Fail to create new user"
            })
        }

    }catch(e){
        console.log(e);
        res.status(500).json({
            success: false,
            message: "Some error occured"
        })
    }
};


//login user
const loginUser = async(req, res)=>{
    try{
        const {username, password} = req.body;

        //check if the username exist in our database
        const user = await User.findOne({username});
        if(!user){
            return res.status(400).json({
                success: false,
                message: `Sorry! user doesn't exist`
            })
        }

        //check if the password is correct
        const checkUserPassword = await bcrypt.compare(password, user.password);
        if(!checkUserPassword){
            return res.status(400).json({
                success: false,
                message: "Invalid credentials"
            })
        }

        //create user token
        const accessToken = jwt.sign({
            userId: user._id,
            username: user.username,
            role: user.role
        }, process.env.JWT_SECRET_KEY, {
            expiresIn: '15m'
        })

        res.status(200).json({
            success: true,
            message: 'Logged in successfully',
            accessToken
        })

    }catch(e){
        console.log(e);
        res.status(500).json({
            success: false,
            message: "Some error occured"
        })
    }
};

//chage password
const changePassword = async(req, res)=>{
    try{
        const userId = req.userInfo.userId;

        //extract old password and new password from request body
        const {oldPassword, newPassword} = req.body;

        //find the current logged in user 
        const user = await User.findById(userId)
        if(!user){
            return res.status(401).json({
                success: false,
                message: "user not find"
            })
        }

        //check if the old password is correct
        const isPasswordMatch = await bcrypt.compare(oldPassword, user.password);
        if (!isPasswordMatch) {
            return res.status(400).json({
                success: false,
                message: "Invalid old password"
            });
        }

        //hash the new password
        const salt = await bcrypt.genSalt(10);
        const hashPassword = await bcrypt.hash(newPassword, salt);

        //update the user's password
        user.password = hashPassword;
        await user.save();

        res.status(200).json({
            success: true,
            message: "Password updated successfully"
        });

    }catch(e){
        console.log(e);
        res.status(500).json({
            success: false,
            message: "Some error occured"
        })
    }
}


module.exports = {registerUser, loginUser, changePassword};