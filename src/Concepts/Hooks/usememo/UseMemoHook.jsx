import React, { useMemo, useState } from "react";

const UseMemoHook = () => {
  const [count, setCount] = useState(0);
  const expensiveCalculation = useMemo(() => {
    let sum = 0;
    for (let i = 1; i <= 10000; i++) {
      sum = sum + i;
    }
    return sum;
  }, [count]);
  console.log(expensiveCalculation);
  return (
    <div>
      <h1>Use Memo</h1>
      <h1 className="text-6xl">{count}</h1>
      <button
        className="p-2 bg-amber-700 cursor-pointer"
        onClick={() => {
          setCount(count + 1);
        }}
      >
        Update
      </button>
    </div>
  );
};

export default UseMemoHook;
