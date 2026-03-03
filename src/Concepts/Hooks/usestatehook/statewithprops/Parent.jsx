import { useState } from "react";
import Child from "./Child";

const Parent = () => {
  const [count, setCount] = useState(0);

  // const [userData, setUserData] = useState();
  // let result = [
  //   { login: "neel", id: 22, image: "sfsd", age: 22 },
  //   { login: "ak", id: 25, image: "sdfssfsd", age: 27 },
  // ];

  // const updateData = (data) => {
  //   setUserData(data);
  // };

  // console.log(userData);
  return (
    <div>
      <h1>{count}</h1>
      <button
        onClick={() => {
          setCount(count + 1);
        }}
      >
        Update count in parent
      </button>
      <hr />
      <Child count={count} setCount={setCount} />

      {/* {result.map((user) => {
        updateData(user);
      })} */}
    </div>
  );
};

export default Parent;
