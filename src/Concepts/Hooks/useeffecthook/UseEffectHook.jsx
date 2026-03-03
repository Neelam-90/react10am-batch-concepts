import { useEffect, useState } from "react";

// rafc
const UseEffectHook = () => {
  const [count, setCount] = useState(0);

  const [val, setVal] = useState(0);

  const fdata = () => {
    console.log("fdata function");
  };
  useEffect(() => {
    fdata();
  }, [count]);
  return (
    <div>
      <h1>UseEffectHookHome</h1>
      <h2>{count}</h2>
      <p>{val}</p>
      <button onClick={() => setCount(count + 1)}>Update Count</button>
      <button onClick={() => setVal(val + 10)}>Update Value</button>
    </div>
  );
};
export default UseEffectHook;
