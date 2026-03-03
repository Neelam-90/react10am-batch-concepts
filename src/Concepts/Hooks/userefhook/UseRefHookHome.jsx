import { useRef } from "react";

const UseRefHookHome = () => {
  const nameRef = useRef();
  // console.log(nameRef);

  const updateText = () => {
    nameRef.current.innerText = "leela";
  };
  console.log("hii");

  return (
    <div>
      <h1 ref={nameRef}>Sundari</h1>
      <button onClick={updateText}>Update name </button>
    </div>
  );
};
export default UseRefHookHome;
