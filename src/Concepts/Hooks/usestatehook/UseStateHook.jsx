import { useState } from "react";

const UseStateHooks = () => {
  // it is used to store the data and update the data dynamically

  //   const data = useState();
  //   console.log(data);

  //   or

  // const [x, y] = useState();
  // console.log(x); //undefined
  // console.log(y); //function

  // const [val, fun] = useState(10); // initial value = 10 (we can pass all datatypes)
  // console.log(val); //10 (stores initial value)
  // console.log(fun); //function (updates the initial value and stores it in val)

  const [count, setCount] = useState(0);

  const updateValue = () => {
    setCount(count + 1);
  };
  const sub = () => {
    setCount(count - 1);
  };
  const reset = () => {
    setCount(0);
  };
  console.log("hello");

  return (
    <div>
      <h1>{count}</h1>
      <button onClick={updateValue}>update</button>
      <button onClick={sub}>Subtract</button>
      <button onClick={reset}> Reset</button>

      {/* <button onClick={updateValue}>count{count}</button> */}
    </div>
  );
};
export default UseStateHooks;
