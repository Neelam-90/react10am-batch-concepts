import { useState } from "react";

const ControlledFormHandling = () => {
  //   const [username, setUsername] = useState("");
  const [formData, setformData] = useState({
    username: "",
    // email: "",
    // passowrd: "",
    // phoneno: "",
  });

  const [error, setError] = useState(null);

  const handleInput = (e) => {
    const { name, value } = e.target;
    setError(null);
    setformData({ ...formData, [name]: value });
  };

  const handleForm = (e) => {
    e.preventDefault();
    if (!formData.username.trim() || formData.username.startsWith(" ")) {
      setError(true);
      return;
    }
    setformData({
      username: "",
    });
    console.log(formData);
  };
  return (
    <div>
      <form onSubmit={handleForm}>
        <input
          type="text"
          placeholder="username"
          name="username"
          onChange={handleInput}
          value={formData.username}
        />
        <br />
        {error ? (
          <p style={{ color: "red" }}>
            Username is required <sup>*</sup>
          </p>
        ) : (
          ""
        )}

        {/* <input
          type="email"
          placeholder="email"
          name="email"
          onChange={handleInput}
        />
        <br />
        <input
          type="text"
          placeholder="password"
          name="password"
          onChange={handleInput}
        />
        <br />
        <input
          type="text"
          placeholder="phoneno"
          name="phoneno"
          onChange={handleInput}
        /> */}
        <button>Submit</button>
      </form>
      <h1>{formData.username}</h1>
      {/* <h1>{formData.email}</h1>
      <h1>{formData.passowrd}</h1>
      <h1>{formData.phoneno}</h1> */}
    </div>
  );
};
export default ControlledFormHandling;
