import { createContext, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { useEffect } from "react";
import { io } from "socket.io-client";

const backendURL = import.meta.env.VITE_BACKEND_URL || "http://localhost:5001";

axios.defaults.baseURL = backendURL;

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem("token") || null);
  const [authUser, setAuthUser] = useState(null);
  const [onlineUsers, setOnlineUsers] = useState([]);
  const [socket, setSocket] = useState(null);

  //chek if the user is authenticated  and if so the user data and connect
  //the socket

  const checkAuth = async () => {
    try {
      const { data } = await axios.get("/api/user/check");
      if (data.success) {
        setAuthUser(data.user);
        connectSocket(data.user);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };
  //Login function to handle user authentication and socket connection

  const login = async (state, credentials) => {
    try {
      const { data } = await axios.post(`/api/user/${state}`, credentials);
      if (data.success) {
        setAuthUser(data.userData);
        connectSocket(data.userData);
        axios.defaults.headers.common["Authorization"] = `Bearer ${data.token}`;
        setToken(data.token);
        localStorage.setItem("token", data.token);
        toast.success(data.message);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };
  //logout function to handle the user ;ogout and socket disconnection
  const logout = async () => {
    localStorage.removeItem("token");
    setToken(null);
    setAuthUser(null);
    setOnlineUsers([]);
    delete axios.defaults.headers.common["Authorization"];
    toast.success("Logged out sucessfully");
    socket?.disconnect();
  };

  //update profile function to handle user profile updated

  const updateProfile = async (body) => {
    try {
      const { data } = await axios.put("/api/user/update-profile", body, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });

      if (data.success) {
        setAuthUser(data.user);
        toast.success("profile updated successfully");
      }
    } catch (error) {
      console.log(error.response?.data); // 👈 add this for debug
      toast.error(error.response?.data?.message || error.message);
    }
  };

  //connect socket functio to handle socket connection and online users updates
  const connectSocket = (userData) => {
    if (!userData) return;

    if (socket) {
      socket.disconnect(); // ✅ clean old socket
    }

    const newSocket = io(backendURL, {
      transports: ["websocket"],
      query: {
        userId: userData._id,
      },
    });

    setSocket(newSocket);

    newSocket.on("getOnlineUsers", (userIds) => {
      console.log("ONLINE USERS:", userIds);
      setOnlineUsers(userIds);
    });
  };

  useEffect(() => {
    console.log("Online Users:", onlineUsers);
  }, [onlineUsers]);

  useEffect(() => {
    if (token) {
      axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
      checkAuth();
    }
  }, [token]);

  const value = {
    axios,
    authUser,
    onlineUsers,
    socket,
    login,
    logout,
    updateProfile,
  };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
export default AuthContext;
