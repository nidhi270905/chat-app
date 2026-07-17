import React, { useContext, useEffect, useState } from "react";
import assets from "../assets/assets";
import { useNavigate } from "react-router-dom";

import { AuthContext } from "../../context/AuthContext";
import { ChatContext } from "../../context/ChatContext";

const Sidebar = () => {
  const {
    getUsers,
    users,
    selectedUser,
    setSelectedUser,
    unseenMessages,
    setUnseenMessages,
  } = useContext(ChatContext);

  const { logout, onlineUsers } = useContext(AuthContext);
  const [input, setInput] = useState(false);
  const navigate = useNavigate();

  const filteredUsers = input
    ? users.filter((user) =>
        user.fullName.toLowerCase().includes(input.toLowerCase()),
      )
    : users;

  useEffect(() => {
    console.log("Sidebar mounted");
    getUsers();
  }, [onlineUsers]);
  return (
    <div
      className={`bg-[#8185B2]/10 h-full p-5 rounded-r-xl overflow-y-scroll text-white 
    ${selectedUser ? "max-md:hidden" : ""}`}
    >
      <div className="pb-5 ">
        <div className="flex justify-between items-center">
          <img src={assets.logo} alt="Logo" className="max-w-40" />
          <div className="relative py-4 group">
            <img
              src={assets.menu_icon}
              alt="menu"
              className="max-h-5 cursor-pointer"
            />
            <div
              className="absolute top-full right-0 z-20 w-30 p-5 rounded-md 
            bg-[#282142] border border-gray-600 text-gray-300 hidden group-hover:block"
            >
              <p
                onClick={() => navigate("/profile")}
                className="cursor-pointer text-sm"
              >
                Edit Profile
              </p>
              <hr className="my-2 border-t border-gray-500" />
              <p onClick={() => logout()} className="cursor-pointer text-sm">
                {" "}
                Log Out{" "}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-[#282142] flex items-center gap-2  rounded-full px-4 py-3 mt-4 ">
          <img src={assets.search_icon} alt="search" className="w-3" />
          <input
            onChange={(e) => setInput(e.target.value)}
            type="text"
            placeholder="search user.."
            className="bg-transparent border-none outline-none text-white text-xs placeholder-[#c8c8c8] flex-1"
          />
        </div>
      </div>

      <div className="flex flex-col">
        {filteredUsers.map((user, index) => (
          <div
            onClick={() => {
              setSelectedUser(user);
              setUnseenMessages((prev) => ({ ...prev, [user._id]: 0 }));
            }}
            key={index}
            className={`flex relative  items-center gap-2 p-3  pl-4 rounded cursor-pointer
        max-sm:text-sm ${selectedUser?._id === user._id ? "bg-[#282142]/50" : ""}`}
          >
            <img
              src={user?.profilePic || assets.avatar_icon}
              className="w-[35px] aspect-[1/1] rounded-full"
            />
            <div className="flex flex-col leading-5">
              <p>{user.fullName}</p>
              {onlineUsers.includes(user._id) ? (
                <span className="text-xs text-green-500">Online</span>
              ) : (
                <span className="text-xs text-neutral-500">Offline</span>
              )}
            </div>
            {unseenMessages[user._id] > 0 && (
              <p
                className="absolute top-4 right-4 bg-red-500 text-white text-xs rounded-full w-5 h-5
          flex items-center justify-center rounded-full bg-violet-500/50"
              >
                {unseenMessages[user._id]}{" "}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Sidebar;
