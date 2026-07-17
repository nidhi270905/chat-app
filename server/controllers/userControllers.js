
import { generateToken } from "../library/utils.js";
import User from "../models/User.js";
import bcrypt from "bcryptjs";
import cloudinary from "../library/cloudinary.js";

//signup a new user 
export const signup = async (req, res) => {
    try {
        const { fullName, email, password, bio } = req.body;
if (!fullName || !email || !password || !bio) {
    return res.json ({success: false, message: "Missing Details"})
}
const user = await User.findOne({email});
if (user) {
    return res.json ({success: false, message: "User already exists"})
}

const salt = await bcrypt.genSalt(10);  
const hashedPassword = await bcrypt.hash(password, salt);

const newUser = await User.create({
    fullName, email, password: hashedPassword, bio      
});

const token = generateToken(newUser._id);
res.json({success: true, userData: newUser, message: "Account created successfully", token})
}

catch (error) {
    console.error(error.message);
res.json({success: false, message: error.message})

}
}

//controller to login user 

export const login = async (req, res) => { 
    try{
        const {email, password} = req.body;
        const userData = await User.findOne({ email });

if (!userData) {
  return res.json({ success: false, message: "User not found" });
}

const ispasswordCorrect = await bcrypt.compare(password, userData.password);
        if(!ispasswordCorrect) {
            return res.json ({success: false, message: "Invalid credentials"})
        }
        const token = generateToken(userData._id);
        res.json({success: true, userData, message: "Login successful", token})
    }

catch (error) {
    console.error(error.message);
res.json({success: false, message: error.message})

 }
}

// controller to check if user is authenticated
export const checkAuth = async (req, res) => {
    res.json ({success: true, user:req.user })
}

//controller to update user profile details
export const updateProfile = async (req, res) => {
  try {
    const { profilePic, fullName, bio } = req.body;
    console.log("USER ID:", req.user?._id); // 👈 ADD HERE
    console.log("IMAGE RECEIVED:", profilePic?.slice(0,50));
    const userId = req.user._id;

    let updatedUser;

    if (profilePic) {
  console.log("UPLOAD STARTING...");

  const upload = await cloudinary.uploader.upload(profilePic);

  console.log("UPLOAD RESULT:", upload.secure_url);

  updatedUser = await User.findByIdAndUpdate(
    userId,
    {
      profilePic: upload.secure_url,
      fullName,
      bio
    },
    { new: true }
  );
}

    res.json({ success: true, user: updatedUser });

  } catch (error) {
    console.error(error.message);
    res.json({ success: false, message: error.message });
  }
};