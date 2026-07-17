
import Message from "../models/Message.js"; 
import User from "../models/User.js";   
import cloudinary from "../library/cloudinary.js";
import { io, userSocketMap } from "../server.js";

//get all users except the logged in user
export const getUsersForSidebar = async (req, res) => { 
    try{
        const userId = req.user._id;
        const filteredUsers = await User.find({_id: {$ne: userId}}).select("-password");

        //Count number of messages not seen 4

        console.log("Logged in user:", userId);

        console.log(
            "Users in DB:",
            await User.find().select("fullName email")
        );

        console.log("Filtered Users:", filteredUsers);

        const unseenMessages = {}
        const promise = filteredUsers.map(async (user) => {
            const messages = await Message.find({senderId: user._id, receiverId: userId, seen: false})
            if (messages.length > 0) {
                unseenMessages[user._id] = messages.length;
            }
    })
await Promise.all(promise);
res.json({success: true, users: filteredUsers, unseenMessages})

}

catch (error) {
    console.error(error.message);
    res.json({success: false, message: error.message})   
}
}
    

//get all messages for selecteduser

export const getMessages = async (req, res) => {
try{
    const {id: selectquserId} = req.params;
    const myId = req.user._id;

    const messages = await Message.find({
        $or:[
            {senderId: myId, receiverId: selectquserId},
            {senderId: selectquserId, receiverId: myId}
        ]
    })
            await Message.updateMany({senderId: selectquserId, receiverId: myId}, 
                {seen: true})
    res.json({success: true, messages})
}
catch (error) {
    console.error(error.message);
    res.json({success: false, message: error.message})
}

}

// api to mark messages as seen when user clicks on the chat
export const markMessagesAsSeen = async (req, res) => {
    try{
        const {id} = req.params;
        await Message.updateMany(  
              { _id: id },
             {seen: true})
        res.json({success: true})
    }
    catch (error) {
        console.error(error.message);
        res.json({success: false, message: error.message})
    }
}


//send message to selected user

export const sendMessage = async (req, res) => {
    try{
        const {text, image } = req.body;
        const senderId = req.user._id;
        const receiverId = req.params.id;
        let imageUrl;
        if (image) {
            const uploadResponse = await cloudinary.uploader.upload(image) 
            imageUrl = uploadResponse.secure_url;
        }

        const newMessage = new Message({
            senderId,
            receiverId,
            text,
            image: imageUrl
        });

        await newMessage.save();

        //Emit the new message to receiver if online
        const receiverSocketId = userSocketMap[receiverId];
        if (receiverSocketId) {
            io.to(receiverSocketId).emit("newMessage",newMessage);
        }
        res.json({success: true, newMessage});

    }
    catch (error) {
        console.error(error.message);
        res.json({success: false, message: error.message})
    }
}