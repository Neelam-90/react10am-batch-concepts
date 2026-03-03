import { useRef } from "react";
import "./UserefHook.css";

const UseRefHookTask1 = () => {
  const themeRef = useRef();
  const changeTheme = () => {
    themeRef.current.classList.toggle("dark");
    console.log(themeRef.current.classList.value);
    console.log(themeRef.current.className);
  };

  return (
    <div className="homepage" ref={themeRef}>
      <button onClick={changeTheme}>Theme</button>
      <p>Lorem ipsum dolor sit amet.</p>
    </div>
  );
};

export default UseRefHookTask1;
