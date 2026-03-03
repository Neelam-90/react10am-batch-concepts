import { useState } from "react";

const ControlledForm2 = () => {
  const [formData, setformData] = useState({
    username: "",
    email: "",
    password: "",
    course: "",
  });

  const { username, email, password, course } = formData;

  const handleInput = (e) => {
    const { name, value } = e.target;
    setformData({ ...formData, [name]: value });
  };

  const handleForm = (e) => {
    e.preventDefault();
    console.log(formData);
    setformData({
      username: "",
      email: "",
      password: "",
      course: "",
    });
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

        <input
          type="text"
          placeholder="email"
          name="email"
          onChange={handleInput}
          value={formData.email}
        />
        <input
          type="text"
          placeholder="password"
          name="password"
          onChange={handleInput}
          value={formData.password}
        />
        <div>
          <label htmlFor="course">course</label>
          <select
            name="course"
            id="course"
            // value={course}
            onChange={handleInput}
          >
            <option value="" selected={!course ? true : false}></option>
            <option value="Btech" selected>
              Btech
            </option>
            <option value="Bsc">Bsc</option>
            <option value="MCA">MCA</option>
            <option value="Mtech">Mtech</option>
          </select>
        </div>
        <button>Submit</button>
      </form>
    </div>
  );
};
export default ControlledForm2;
