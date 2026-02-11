import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";

import { LogOut, Mail, User } from "lucide-react";
import { AuthContext } from "../context/AuthContext";
import { apiRequest } from "../services/api";

const Profile = () => {
  const { updateUser, currentUser } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await apiRequest.post("/auth/logout");
      updateUser(null);
      navigate("/");
    } catch (error) {
      console.log(error);
    }
  };

  if (!currentUser) return null;

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f3efe7] font-serif">
      <div className="w-full max-w-md bg-[#faf7f2] rounded-2xl shadow-xl p-8 border border-[#d6cfc4]">
        {/* Avatar */}
        <div className="flex flex-col items-center">
          {currentUser.avatar ? (
            <img
              src={currentUser.avatar}
              className="w-28 h-28 rounded-full bg-[#d8cfc2] border-4 border-[#b7a99a] shadow-inner flex items-center justify-center text-4xl text-[#5a4a3f]"
            />
          ) : (
            <div className="w-28 h-28 rounded-full bg-[#d8cfc2] border-4 border-[#b7a99a] shadow-inner flex items-center justify-center text-4xl text-[#5a4a3f]">
              {currentUser.username?.charAt(0).toUpperCase()}
            </div>
          )}

          <h2 className="mt-4 text-2xl font-bold text-[#4a3b2f] tracking-wide">
            {currentUser.username}
          </h2>
          <p className="text-sm text-[#7a6a5c] italic">
            Vintage Todo Enthusiast
          </p>
        </div>

        {/* User Info */}
        <div className="mt-8 space-y-4">
          <div className="flex items-center gap-3 text-[#5f5045]">
            <User size={18} />
            <span className="text-sm">{currentUser.username}</span>
          </div>
          <div className="flex items-center gap-3 text-[#5f5045]">
            <Mail size={18} />
            <span className="text-sm">{currentUser.email}</span>
          </div>
        </div>

        {/* Divider */}
        <div className="my-6 border-t border-dashed border-[#c7bfb4]" />

        {/* Logout Button */}
        <button
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-[#6b4f3f] text-[#faf7f2] hover:bg-[#5a4032] transition shadow-md"
        >
          <LogOut size={18} />
          Logout
        </button>
      </div>
    </div>
  );
};

export default Profile;
