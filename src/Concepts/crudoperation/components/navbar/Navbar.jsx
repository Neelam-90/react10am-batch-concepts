import React, { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { GlobalContextApi } from "../../context/GlobalContext";

const Navbar = () => {
  const { currentUser } = useContext(GlobalContextApi);
  return (
    <div className="h-19.5 w-screen bg-linear-to-r from-sky-400 to-cyan-800 flex items-center justify-between px-6 ">
      <div className="text-xl font-bold text-amber-50">LOGO</div>

      <ul className="flex items-center justify-around gap-20 text-amber-50">
        <li className=" p-2 hover: bg-violet-600 rounded-md  cursor-pointer hover:underline ">
          <Link to="/home">Home</Link>
        </li>
        <li className="cursor-pointer hover:underline ">
          <Link to="/about">About</Link>
        </li>
        <li className="cursor-pointer hover:underline">
          <Link to="/profile">Profile</Link>
        </li>
        <li className="cursor-pointer hover:underline">
          <Link to="/contact">Contact</Link>
        </li>
      </ul>

      {currentUser ? (
        <h1>{currentUser.username}</h1>
      ) : (
        <button className="px-7 py-2 border-2 rounded-lg cursor-pointer bg-blue-300 text-lg font-medium ">
          <Link to="/login">Login</Link>
        </button>
      )}
    </div>
  );
};

export default Navbar;
