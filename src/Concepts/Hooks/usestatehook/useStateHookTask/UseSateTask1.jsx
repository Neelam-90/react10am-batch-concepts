import { FaHeartBroken, FaRegHeart } from "react-icons/fa";
import { GoHeartFill } from "react-icons/go";
import { useState } from "react";

const UseSateTask1 = () => {
  //   const [proposal, SetProposal] = useState(null);

  //   const accept = () => {
  //     SetProposal(true);
  //   };
  //   const reject = () => {
  //     SetProposal(false);
  //   };

  //   const reset = () => {
  //     SetProposal(null);
  //   };
  const [proposal, SetProposal] = useState(<FaRegHeart />);

  const accept = () => {
    SetProposal(<GoHeartFill fill="red" />);
  };
  const reject = () => {
    SetProposal(<FaHeartBroken fill="red" />);
  };

  const reset = () => {
    SetProposal(<FaRegHeart />);
  };
  return (
    <div className="box">
      <div className="icon">
        {/* {proposal === null ? (
          <FaRegHeart />
        ) : proposal === true ? (
          <GoHeartFill fill="red" />
        ) : (
          <FaHeartBroken fill="red" />
        )} */}
        {proposal}
      </div>
      <div className="btn">
        <button onClick={accept}>Accept</button>
        <button onClick={reject}>Reject</button>
        <button onClick={reset}>Need Time</button>
      </div>
    </div>
  );
};
export default UseSateTask1;
