import React, { useContext, useEffect, useState } from "react";
import { GlobalContextApi } from "../../context/GlobalContext";
import { useParams } from "react-router-dom";
import axios from "axios";

const Profile = () => {
  const { userId } = useParams();
  const [user, setUser] = useState("");
  const fdata = async () => {
    const { data } = await axios.get(`http://localhost:3000/users/${userId}`);
    setUser(data);
  };
  console.log(user);
  useEffect(() => {
    fdata();
  }, []);
  // const { currentUser } = useContext(GlobalContextApi);
  return (
    // <div>
    //   {/* <h1>Profile</h1>
    //   {currentUser ? <p>{currentUser.username}</p> : <p>Not logged in </p>} */}
    //   <h1>{user.username}</h1>
    //   {/* {!user ? <h2>No user</h2> : <h1>{user.username}</h1>} */}
    // </div>
    <div className="flex justify-center items-center w-full ">
      <div className="bg-white shadow-lg rounded-xl p-6 w-90 h-87.5 flex flex-col items-center justify-between">
        <img
          alt="profile"
          className="w-34 h-34 rounded-full mx-auto mb-4 bg-amber-500 border-2 border-red-600"
        />
        <h2 className="text-xl font-bold">{user.username}</h2>
        <p className="text-gray-900">Age: {user.age}</p>
        <p className="text-gray-900">Email: {user.email}</p>
        <div className="flex justify-center gap-4">
          <button className="h-8.75 w-37.5 bg-blue-500 hover:bg-blue-600 text-white mt-4   rounded">
            Update Profile
          </button>
          <button className="h-8.75 w-37.5 bg-red-500 hover:bg-red-600 text-white mt-4  rounded">
            Delete Profile
          </button>
        </div>
      </div>
    </div>
  );
};

export default Profile;
