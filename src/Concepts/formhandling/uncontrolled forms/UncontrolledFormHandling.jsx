import { useRef } from "react";
import { toast } from "react-toastify";

const UncontrolledFormHandling = () => {
  const usernameRef = useRef(null);
  const age = useRef(null);
  const maleRef = useRef(null);
  const femaleRef = useRef(null);
  const othersRef = useRef(null);
  // const choice = useRef(null);

  const HandleEvent = (e) => {
    e.preventDefault();
    const username = usernameRef.current.value;
    if (!username) {
      toast.error("All fields are reuired", { position: "top-right" });
      return;
    }
    const gender = maleRef.current.checked
      ? "male"
      : femaleRef.current.checked
        ? "female"
        : othersRef.current.checked
          ? "others"
          : null;
    console.log(gender);
    // console.log(usernameRef.current.value);
    // console.log(age.current.value);

    // console.log(e);
    // console.log("form submitted");
  };

  return (
    <>
      <form onSubmit={HandleEvent}>
        <input type="text" placeholder="enter your name " ref={usernameRef} />
        <br />
        <input type="text" placeholder="enter your age " ref={age} />
        <br />
        <label htmlFor="male">
          <input
            type="radio"
            value="male"
            id="male"
            name="gender"
            ref={maleRef}
          />
          Male
        </label>

        <label htmlFor="female">
          <input
            type="radio"
            value="female"
            id="female"
            name="gender"
            ref={femaleRef}
          />
          Female
        </label>

        <label htmlFor="others">
          <input
            type="radio"
            value="others"
            id="others"
            name="gender"
            ref={othersRef}
          />
          Others
        </label>

        {/* <input type="checkbox" ref={choice} /> */}
        <button>Submit</button>
      </form>
    </>
  );
};

export default UncontrolledFormHandling;
