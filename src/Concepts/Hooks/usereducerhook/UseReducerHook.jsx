import React, { useReducer } from "react";

const UseReducerHook = () => {
  const reducer = (state, action) => {
    switch (action) {
      case "INCREAMENT":
        return state + 1;
      case "DECREAMENT":
        return state - 1;
      case "RESET":
        return 0;
      default:
        return state;
    }
  };

  const [count, dispatch] = useReducer(reducer, 0);
  console.log(count);

  return (
    <div>
      <h1 className="text-3xl">{count}</h1>
      <button
        onClick={() => dispatch("INCREAMENT")}
        className="py-4 px-4 rounded-2xl bg-amber-500"
      >
        Increament
      </button>
      <button
        onClick={() => dispatch("DECREAMENT")}
        className="py-4 px-4 rounded-2xl bg-amber-500"
      >
        Decreament
      </button>
      <button
        onClick={() => dispatch("RESET")}
        className="py-4 px-4 rounded-2xl bg-amber-500"
      >
        Reset
      </button>
    </div>
  );
};
export default UseReducerHook;
