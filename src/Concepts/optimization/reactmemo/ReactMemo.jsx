import React, { useState } from "react";
import Child from "./Child";

const ReactMemo = () => {
  const [count, setCount] = useState(0);
  console.log("parent");
  return (
    <div>
      <h1>ReactMmeo</h1>
      <p className="text-3xl">{count}</p>
      <button
        className="p-3 border bg-blue-500 text-white cursor-pointer"
        onClick={() => setCount(count + 1)}
      >
        Update
      </button>
      <hr />
      {/* <Child name={"Neelam"} /> */}
      <Child name={count} />
    </div>
  );
};

export default ReactMemo;
