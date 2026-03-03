import "./loginpage.css";
// import Child from "../../assets/Child.jpg";
import { toast } from "react-toastify";
import { useRef } from "react";
import { FaFacebookSquare, FaLock, FaUser } from "react-icons/fa";
import Image from "./Image";
import { FcGoogle } from "react-icons/fc";

const LoginPage = () => {
  const usernameRef = useRef(null);
  const passwordRef = useRef(null);

  const HandleEvent = (e) => {
    e.preventDefault();
    const username = usernameRef.current.value;
    const password = passwordRef.current.value;
    // if (!username) {
    //   usernameRef.current.style.outline = "1px solid red";
    //   toast.error("Username is required", { position: "top-right" });
    //   return;
    // }
    // if (!password) {
    //   passwordRef.current.style.outline = "1px solid red";
    //   toast.error("Password is required", { position: "top-right" });
    //   return;
    // }

    if (!username && !password) {
      !username
        ? (usernameRef.current.style.outline = "2px solid red")
        : !password
          ? (passwordRef.current.style.outline = "2px solid red")
          : null;
      toast.error("Username is required", { position: "top-right" });
      // setTimeout
      return;
    }

    console.log({ username, password });
    if (username === "neelam" && password === "999") {
      toast.success("Login successfull", { position: "top-right" });
      usernameRef.current.value = "";
      passwordRef.current.value = "";
      return;
    }

    toast.error("Incorrect Username or password", { position: "top-right" });

    // console.log("Username:", username);
    // console.log("Password:", password);
  };

  return (
    <div className="container">
      <div className="card">
        <div className="left">
          <h2>LOGIN</h2>
          <p>Lorem ipsum dolor sit amet.</p>
          <form onSubmit={HandleEvent}>
            <div className="input-box">
              <FaUser className="icon" />
              <input type="text" placeholder="Username" ref={usernameRef} />
            </div>

            <div className="input-box">
              <FaLock className="icon" />
              <input type="password" placeholder="Password" ref={passwordRef} />
            </div>

            <button type="submit" className="login-btn">
              Login Now
            </button>
          </form>

          <p className="other">Login With others</p>
          <button className="google">
            {/* <FaGoogle className="google-icon" /> */}
            <FcGoogle className="google-icon" />
            Login with google
          </button>
          <button className="facebook">
            <FaFacebookSquare className="facebook-icon" />
            Login with Facebook
          </button>
        </div>
        {/* <div className="right">
          <div className="inner-right">
            <img src={Child} alt="" />
          </div>
        </div> */}
        <Image />
      </div>
    </div>
  );
};
export default LoginPage;
