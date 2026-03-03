import { useState } from "react";

const Child = ({ count, setCount }) => {
  const [val, setVal] = useState(10);

  console.log("child");
  return (
    <div>
      <h2>{count}</h2>
      <button
        onClick={() => {
          setCount(count + 1);
        }}
      >
        Update count from child
      </button>

      <h2>Value {val}</h2>
      <button
        onClick={() => {
          setVal(val + 10);
        }}
      >
        Update value
      </button>
    </div>
  );
};

// const Child = ({}) => {
//   return (
//     <div>
//       <h1></h1>
//     </div>
//   );
// };

export default Child;
