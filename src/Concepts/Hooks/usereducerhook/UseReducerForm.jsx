import axios from "axios";
import React, { useReducer } from "react";

const UseReducerForm = () => {
  const initialform = {
    //step-2
    username: "",
    age: "",
  };

  const formreducer = (state, action) => {
    console.log(state);
    console.log(action);
    //step-3
    switch (action.type) {
      case "update": {
        return { ...state, ...action.payload };
      }
      case "submit": {
        //writing logic using try catch post to send the data to backend
        console.log("final data", action.payload);
      }
      case "clear": {
        return initialform;
      }
      default:
        return state;
    }
  };

  const [formData, dispatch] = useReducer(formreducer, initialform); //step-1

  const handleInput = (e) => {
    const { name, value } = e.target;
    dispatch({ type: "update", payload: { [name]: value } });
  };

  const handleForm = (e) => {
    e.preventDefault();
    dispatch({ type: "submit", payload: formData });
    dispatch({ type: "clear" });
  };
  return (
    <div>
      <form action="" onSubmit={handleForm}>
        <input
          type="text"
          className="border"
          placeholder="your name"
          name="username"
          value={formData.username}
          onChange={handleInput}
        />

        <input
          type="number"
          className="border"
          placeholder="your age"
          name="age"
          value={formData.age}
          onChange={handleInput}
        />
        <br />
        <br />
        <button className="border">Submit</button>
      </form>
      <h1>{formData.username}</h1>
    </div>
  );
};

export default UseReducerForm;
