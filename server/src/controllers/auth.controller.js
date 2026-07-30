import User from "../models/user.model.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import {
    generateAccessToken,
    generateRefreshToken,
} from "../utils/generateToken.js";


// Replace ONLY this function
export const loginUser = async (req, res) => {
    try {

        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Email and Password are required",
            });
        }

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found",
            });
        }

        const isPasswordCorrect = await bcrypt.compare(
            password,
            user.password
        );

        if (!isPasswordCorrect) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password",
            });
        }
        const accessToken = generateAccessToken(user);

        const refreshToken = generateRefreshToken(user);
        
        user.refreshToken = refreshToken;

await user.save();

res.status(200).json({
    success: true,
    message: "Login Successful",
    accessToken,
    refreshToken,
    user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
    },
});

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message,
        });

    }
};

// Keep this function exactly as it is
export const registerUser = async (req, res) => {
    try {
        const { fullName, email, password } = req.body;

        if (!fullName || !email || !password) {
            return res.status(400).json({
                success: false,
                message: "All fields are required",
            });
        }

        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(409).json({
                success: false,
                message: "User already exists",
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await User.create({
            fullName,
            email,
            password: hashedPassword,
        });

        res.status(201).json({
            success: true,
            message: "User registered successfully",
            data: {
                id: user._id,
                fullName: user.fullName,
                email: user.email,
            },
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message,
        });

    }
};

//protect middleware is used to protect routes and ensure that only authenticated users can access them. It checks for a valid JWT token in the request headers, verifies it, and attaches the user information to the request object if the token is valid. If the token is missing or invalid, it responds with an appropriate error message.
export const getProfile = async (req, res) => {

    try {

        res.status(200).json({

            success: true,

            message: "Profile fetched successfully",

            user: req.user

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};
// refreshToken api code start from here controller to the other directorys

export const refreshAccessToken = async (req, res) => {

    try {

    const { refreshToken } = req.body;

    if (!refreshToken) {
        return res.status(401).json({
            success: false,
            message: "Refresh Token is required",
        });
    }

    const decoded = jwt.verify(
        refreshToken,
        process.env.JWT_REFRESH_SECRET
    );

    const user = await User.findById(decoded.id);

    if (!user) {
        return res.status(404).json({
            success: false,
            message: "User not found",
        });
    }

    if (user.refreshToken !== refreshToken) {
        return res.status(401).json({
            success: false,
            message: "Invalid Refresh Token",
        });
    }

    const newAccessToken = generateAccessToken(user);

    res.status(200).json({

    success:true,

    message:"Access Token Refreshed",

    accessToken:newAccessToken

});
    // More code will come here...

} catch (error) {

    return res.status(401).json({
        success: false,
        message: error.message,
    });

}

};

// export const logoutUser = async (req, res) => {
//     try {

//         const { refreshToken } = req.body;

//         if (!refreshToken) {
//             return res.status(400).json({
//                 success: false,
//                 message: "Refresh Token is required",
//             });
//         }

//         console.log("Refresh Token from Postman:", refreshToken);

//         const user = await User.findOne({ refreshToken });

//         console.log("User found:", user);

//         if (!user) {
//             return res.status(404).json({
//                 success: false,
//                 message: "User not found",
//             });
//         }

//         user.refreshToken = "";

//         await user.save();

//         res.status(200).json({
//             success: true,
//             message: "Logout Successful",
//         });

//     } catch (error) {

//         res.status(500).json({
//             success: false,
//             message: error.message,
//         });

//     }
// }; 