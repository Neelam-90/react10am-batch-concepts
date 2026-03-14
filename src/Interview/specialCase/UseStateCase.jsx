import React, { useState } from "react";

const UseStateCase = () => {
  const [count, setCount] = useState(0);
  const updateCount = () => {
    setCount((prevState) => prevState + 1);
    setCount((prevState) => prevState + 1);
    setCount((prevState) => prevState + 1);
  };
  return (
    <div>
      <h1>{count}</h1>
      <button className="border" onClick={updateCount}>
        Update
      </button>
    </div>
  );
};

export default UseStateCase;
