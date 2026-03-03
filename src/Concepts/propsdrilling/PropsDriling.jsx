import React from "react";
import C1 from "./C1.JSX";

const PropsDriling = () => {
  const data = { username: "sundari", message: "i love u" };
  return (
    <div>
      <C1 data={data} />
    </div>
  );
};
export default PropsDriling;
