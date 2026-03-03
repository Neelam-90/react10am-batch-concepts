import React, { useState } from "react";

const UseCallbackHook = () => {
  const [count, setCount] = useState(0);
  return (
    <div>
      <h1>UseCallbackHook</h1>
      <p className="text=6xl">{count}</p>
      <button
        className="p-3 bg-blue-500 cursor-pointer"
        onClick={() => {
          setCount(count + 1);
        }}
      >
        {" "}
        Update
      </button>
    </div>
  );
};

export default UseCallbackHook;
