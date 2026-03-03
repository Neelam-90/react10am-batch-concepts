import { useState } from "react";
import { FaRegEdit } from "react-icons/fa";

const UseStateTask2 = () => {
  const [user, setUser] = useState({
    username: "Neelam",
    age: 22,
    email: "neelamswain@gmail.com",
    phone: "9861013737",
    imageurl:
      "https://images.pexels.com/photos/14862183/pexels-photo-14862183.jpeg",
    loc: "bbsr",
  });
  const { username, age, email, phone, imageurl, loc } = user;

  const UpdateName = () => {
    const newName = prompt("enter your name", username);
    setUser({ ...user, username: newName });
  };

  const Updateemail = () => {
    const newEmail = prompt("enter your email", email);
    setUser({ ...user, email: newEmail });
  };

  return (
    <div className="card">
      <img src={user.imageurl} alt="" />
      <div className="container">
        <h2>
          {username} <FaRegEdit cursor={"pointer"} onClick={UpdateName} />{" "}
        </h2>
        <p>age</p>
        <p>{email}</p>
      </div>
    </div>
  );
};
export default UseStateTask2;
