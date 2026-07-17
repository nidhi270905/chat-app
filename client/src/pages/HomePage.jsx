import React, { useState, useContext } from "react";
import Slidebar from "../components/Slidebar";
import ChatContainer from "../components/ChatContainer";
import RightSidebar from "../components/RightSidebar";
import { ChatContext } from "../../context/ChatContext";
const HomePage = () => {
  const { selectedUser } = useContext(ChatContext);
  return (
    <div className="border w-full h-full flex flex-col items-center justify-center px-3 sm:px-6 py-2">
      <div
        className={`w-full max-w-6xl backdrop-blur-xl border-2 border-gray-300 rounded-xl
h-[80vh] grid min-h-0 grid-cols-1 relative 
${selectedUser ? "md:grid-cols-[300px_1fr_300px]" : "md:grid-cols-[300px_1fr]"}`}
      >
        <Slidebar />

        <ChatContainer />

        <RightSidebar />
      </div>
    </div>
  );
};

export default HomePage;
